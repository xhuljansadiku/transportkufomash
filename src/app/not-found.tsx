// Fallback for requests that never reach the [locale] segment.
export default function GlobalNotFound() {
  return (
    <html lang="sq">
      <body style={{ fontFamily: "system-ui, sans-serif", display: "grid", placeItems: "center", minHeight: "100vh", margin: 0 }}>
        <div style={{ textAlign: "center" }}>
          <h1 style={{ color: "#292761" }}>404</h1>
          <p>
            <a href="/">Begravningsbyrå Kosova</a>
          </p>
        </div>
      </body>
    </html>
  );
}
