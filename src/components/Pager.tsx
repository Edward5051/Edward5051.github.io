import { PAGES } from "../data/portfolio";

export function Pager({ index }: { index: number }) {
  const previous = PAGES[index - 1];
  const next = PAGES[index + 1];

  return (
    <footer className="pager">
      {previous ? <a href={`#/${previous.id}`}>Back: {previous.title}</a> : <span />}
      <span>
        Page {index + 1} of {PAGES.length}
      </span>
      {next ? (
        <a className="pager-next" href={`#/${next.id}`}>
          Next: {next.title}
        </a>
      ) : (
        <a className="pager-next" href="#/cover">
          Read it again
        </a>
      )}
    </footer>
  );
}
