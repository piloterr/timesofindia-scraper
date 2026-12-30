// The Times of India Article API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node article.mjs

const params = new URLSearchParams({
  "query": "https://timesofindia.indiatimes.com/auto/cars/2026-maruti-brezza-launched-at-rs-7-40-lakh-engine-features-more/articleshow/132607901.cms",
});

const response = await fetch(`https://api.piloterr.com/v2/timesofindia/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
