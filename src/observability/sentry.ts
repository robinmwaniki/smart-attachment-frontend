import * as Sentry from "@sentry/react";

const SENSITIVE_KEY =
  /(authorization|cookie|token|password|secret|email|phone|mobile|first.?name|last.?name|full.?name|address|national.?id|student.?id|applicant|cv|resume|cover.?letter|document|file.?content|request.?body)/i;

const EMAIL = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const BEARER = /\bBearer\s+[A-Z0-9._~+/-]+=*/gi;
const JWT = /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g;

export function redactSensitiveFields<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => redactSensitiveFields(item)) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        SENSITIVE_KEY.test(key) ? "[Filtered]" : redactSensitiveFields(item),
      ]),
    ) as T;
  }

  if (typeof value === "string") {
    return value
      .replace(BEARER, "Bearer [Filtered]")
      .replace(JWT, "[Filtered]")
      .replace(EMAIL, "[Filtered email]") as T;
  }

  return value;
}

/** Sentry remains entirely disabled until a public project DSN is configured. */
export function initializeSentry(): boolean {
  const dsn = import.meta.env.VITE_SENTRY_DSN?.trim();
  if (!dsn) return false;

  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
    release: import.meta.env.VITE_APP_RELEASE || undefined,
    dataCollection: { userInfo: false },
    tracesSampleRate: 0,
    beforeSend(event) {
      const sanitized = redactSensitiveFields(event) as typeof event;
      delete sanitized.user;

      if (sanitized.request) {
        delete sanitized.request.headers;
        delete sanitized.request.cookies;
        delete sanitized.request.data;
        delete sanitized.request.query_string;

        if (sanitized.request.url) {
          try {
            const url = new URL(sanitized.request.url);
            url.search = "";
            url.hash = "";
            sanitized.request.url = url.toString();
          } catch {
            sanitized.request.url = "[Filtered URL]";
          }
        }
      }

      return sanitized;
    },
    beforeBreadcrumb(breadcrumb) {
      return redactSensitiveFields(breadcrumb);
    },
  });

  return true;
}
