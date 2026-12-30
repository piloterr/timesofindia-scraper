#!/usr/bin/env bash
# The Times of India Article API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./article.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/timesofindia/article" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://timesofindia.indiatimes.com/auto/cars/2026-maruti-brezza-launched-at-rs-7-40-lakh-engine-features-more/articleshow/132607901.cms
