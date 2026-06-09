"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Input } from "@/ui/atoms/Input";
import { Button } from "@/ui/atoms/Button";

type SearchBarProps = {
  className?: string;
};

export const SearchBar = ({ className }: SearchBarProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlTerm = searchParams.get("s") ?? "";
  const [term, setTerm] = useState(urlTerm);

  useEffect(() => {
    setTerm(urlTerm);
  }, [urlTerm]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = term.trim();
    if (!trimmed) return;
    router.push(`/search?s=${encodeURIComponent(trimmed)}`);
  };

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    setTerm(next);
    if (next === "" && urlTerm !== "") {
      router.push("/");
    }
  };

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className={`flex w-full items-center gap-2 ${className ?? ""}`}
    >
      <label htmlFor="search-input" className="sr-only">
        Buscar productos
      </label>
      <Input
        id="search-input"
        name="s"
        type="search"
        placeholder="Buscar productos..."
        value={term}
        onChange={onChange}
        autoComplete="off"
      />
      <Button type="submit" aria-label="Buscar">
        Buscar
      </Button>
    </form>
  );
};
