import * as Sentry from "@sentry/react";

export function AppErrorBoundary({ children }: { children: React.ReactNode }) {
  return (
    <Sentry.ErrorBoundary
      fallback={
        <main className="content" role="alert" aria-live="assertive">
          <section className="notice" style={{ margin: "48px auto" }}>
            <h1>Something went wrong</h1>
            <p>The page could not be displayed. Please reload and try again.</p>
            <button className="primary-button" type="button" onClick={() => window.location.reload()}>
              Reload page
            </button>
          </section>
        </main>
      }
    >
      {children}
    </Sentry.ErrorBoundary>
  );
}
