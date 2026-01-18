# TODO: Integrate Currents API for Better News Coverage

## Current Status
- NewsAPI provides limited articles (5-20) with old dates (Oct 15)
- User wants comprehensive financial news like TradingView
- Integrated Currents API (600 requests/day free) as primary source

## Plan
- [x] Add Currents API configuration to api.js
- [x] Update newsService.js with Currents API functions and fallback chain
- [x] Create test script for Currents API
- [x] Test Currents API connection (FAILED - timeout)
- [ ] Debug Currents API timeout issue
- [ ] Test article import to database
- [ ] Update NEWS_SETUP.md documentation

## Currents API Details
- API Key: 46ctcyaCiNdaUSUmK5PM4cjJaVoZDhk7ZQaehlvfdiM1vTxV
- Free tier: 600 requests/day, unlimited articles
- Endpoint: https://api.currentsapi.services/v1/search
- Provides real-time news from major sources

## Fallback Chain
1. Currents API (primary - 600 req/day)
2. FMP API (fallback - legacy key)
3. NewsAPI (secondary fallback)
4. Demo data (last resort)

## Issues Found
- Currents API test failed with timeout (10s exceeded)
- Need to investigate API connectivity or key validity

## Next Steps
- [ ] Debug Currents API timeout issue
- [ ] Test NewsAPI with increased page size (50 articles)
- [ ] Verify article import functionality
- [ ] Update NEWS_SETUP.md with current configuration
