import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { PAGES, PROFILE, type PageId } from "../data/portfolio";

function readHash(): PageId {
  const id = window.location.hash.replace("#/", "");
  return PAGES.find((page) => page.id === id)?.id ?? "cover";
}

const indexOf = (id: PageId) => PAGES.findIndex((page) => page.id === id);

/** The current page comes from the address (/#/bida), so links, Back and refresh all work. */
export function usePage() {
  const [id, setId] = useState<PageId>(readHash);
  const index = indexOf(id);

  useEffect(() => {
    let current = readHash();

    const onHashChange = () => {
      const next = readHash();
      if (next === current) return;
      const direction = indexOf(next) > indexOf(current) ? "forward" : "back";
      current = next;

      const show = () => {
        flushSync(() => setId(next));
        window.scrollTo(0, 0);
        document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!("startViewTransition" in document) || reduced) {
        show();
        return;
      }
      document.documentElement.dataset.turn = direction;
      document.startViewTransition(show);
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title =
      id === "cover" ? `${PROFILE.name}, front end engineer` : `${PAGES[index].title} | ${PROFILE.name}`;
  }, [id, index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if ((event.target as HTMLElement).closest("input, textarea")) return;
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      const target = PAGES[index + step];
      if (step && target) window.location.hash = `/${target.id}`;
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  return { id, index };
}
