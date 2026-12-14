import { createSignal, onMount, Show } from "solid-js";

import { MoonIcon, SunIcon } from "@/icons/solid";

type Theme = "light" | "dark";

export const ThemeToggle = () => {
  const [theme, setTheme] = createSignal<Theme>("light");

  const updateTheme = (newTheme: Theme, persist = true) => {
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    setTheme(newTheme);
    if (persist) localStorage.setItem("theme", newTheme);
    document.dispatchEvent(
      new CustomEvent("themeChange", { detail: { theme: newTheme } }),
    );
  };

  onMount(() => {
    // The inline head script already applied the class; just sync state.
    setTheme(
      document.documentElement.classList.contains("dark") ? "dark" : "light",
    );
  });

  const toggleTheme = () =>
    updateTheme(theme() === "light" ? "dark" : "light");

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme() === "light" ? "dark" : "light"} theme`}
      title={`Switch to ${theme() === "light" ? "dark" : "light"} theme`}
      class="inline-flex size-9 items-center justify-center border border-dashed border-transparent transition-colors hover:border-border hover:bg-card cursor-pointer"
    >
      <Show
        when={theme() === "light"}
        fallback={<SunIcon strokeColor="var(--color-secondary)" size={18} />}
      >
        <MoonIcon strokeColor="var(--color-primary)" size={18} />
      </Show>
    </button>
  );
};
