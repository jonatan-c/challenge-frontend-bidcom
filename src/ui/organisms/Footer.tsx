export const Footer = () => (
  <footer className="w-full border-t border-[var(--color-border)] bg-surface">
    <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-[var(--color-foreground-muted)] sm:flex-row">
      <p>© 2026 Bidcom — Challenge Frontend</p>
      <p>
        Datos de{" "}
        <a
          href="https://dummyjson.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground transition hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
        >
          DummyJSON
        </a>
      </p>
    </div>
  </footer>
);
