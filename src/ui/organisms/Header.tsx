import { Suspense } from "react";
import { Logo } from "@/ui/atoms/Logo";
import { SearchBar } from "@/ui/molecules/SearchBar";
import { Input } from "@/ui/atoms/Input";

const SearchBarFallback = () => (
  <Input
    type="search"
    placeholder="Buscar productos..."
    disabled
    aria-hidden
  />
);

export const Header = () => (
  <header className="sticky top-0 z-10 w-full border-b border-[var(--color-border)] bg-surface">
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-6 sm:py-4">
      <Logo />
      <div className="flex-1">
        <Suspense fallback={<SearchBarFallback />}>
          <SearchBar />
        </Suspense>
      </div>
    </div>
  </header>
);
