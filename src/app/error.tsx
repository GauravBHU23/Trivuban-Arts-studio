"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="not-found-page">
      <a className="not-found-brand" href="/">TRIBHUWAN <span>ART STUDIOS</span></a>
      <span className="not-found-code">A MOMENT IN THE WORKSHOP</span>
      <h1>Something got<br />in the way.</h1>
      <p>The page couldn&apos;t finish loading. You can try again or return to the studio.</p>
      <div className="error-actions"><button type="button" className="button button-dark" onClick={reset}>Try again <span aria-hidden="true">↻</span></button><a href="/">Back to the studio <span aria-hidden="true">→</span></a></div>
    </main>
  );
}
