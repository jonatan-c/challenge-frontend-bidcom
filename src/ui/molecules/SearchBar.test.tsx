import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const push = vi.fn();
const searchParams = new URLSearchParams();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  useSearchParams: () => searchParams,
}));

import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("pushes /search?s=$term on submit with the trimmed term", async () => {
    searchParams.delete("s");
    const user = userEvent.setup();
    render(<SearchBar />);

    await user.type(screen.getByRole("searchbox"), "  laptop  ");
    await user.click(screen.getByRole("button", { name: /buscar/i }));

    expect(push).toHaveBeenCalledWith("/search?s=laptop");
  });

  it("does not navigate when the term is empty", async () => {
    searchParams.delete("s");
    const user = userEvent.setup();
    render(<SearchBar />);

    await user.click(screen.getByRole("button", { name: /buscar/i }));

    expect(push).not.toHaveBeenCalled();
  });

  it("URL-encodes the term", async () => {
    searchParams.delete("s");
    const user = userEvent.setup();
    render(<SearchBar />);

    await user.type(screen.getByRole("searchbox"), "smart phones");
    await user.keyboard("{Enter}");

    expect(push).toHaveBeenCalledWith("/search?s=smart%20phones");
  });

  it("pre-fills the input from the URL ?s param", () => {
    searchParams.set("s", "perfumes");
    render(<SearchBar />);
    expect(screen.getByRole("searchbox")).toHaveValue("perfumes");
    searchParams.delete("s");
  });

  it("navigates to / when the input is cleared while ?s is in the URL", async () => {
    searchParams.set("s", "perfumes");
    const user = userEvent.setup();
    render(<SearchBar />);

    await user.clear(screen.getByRole("searchbox"));

    expect(push).toHaveBeenCalledWith("/");
    searchParams.delete("s");
  });
});
