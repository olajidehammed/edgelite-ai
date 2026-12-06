# EdgeLite v0.1 — engineering baseline

Goal: explore useful computing under connectivity, memory and cost constraints. First experiment: offline retrieval of fictional logistics procedures. This is not a language model or validated commercial product.

## Try it
Open `index.html` directly in a current browser. No server, internet, account or API key required. Disconnect Wi-Fi and repeat a query. All data stays in the page; imported data is not persisted. Resource selections are simulations, not device sensors. Future cloud routes are labels only. No actual cloud access exists.

Try: `What if a package is damaged?`, `No internet connection`, and `quantum mechanics black holes`. The last should abstain. The search engine is a keyword baseline, not a semantic model; it can make false matches and miss paraphrases. No safety-critical or sensitive data should be used in the prototype.

## Development
Node.js 22 or newer recommended. No third-party packages needed.

```
node build.js
node --test tests/*.test.js
```

`engine.js` contains retrieval and simulated resource routing. `template.html` is the UI. `build.js` bundles both into a standalone `index.html`. Tests are in `tests/`. A GitHub Actions workflow is provided, not yet activated. The engine tests were run with Node 22 in the development environment. An offline Chromium DOM smoke test passed with HTML injected at a 390 px viewport, including sample search, abstention and custom pack import. Direct file navigation was blocked by the development environment policy; direct file opening and physical handset testing remain outstanding.

Knowledge pack JSON is an array of records, each with unique string `id`, string `title`, string `text`, optional string `keywords`. Example: `sample-pack.json`. Only import content you have permission to use. The demo pack is invented, not an actual organization's policy.

## Bug reporting
Record version, device/OS/browser, network state, exact steps, expected vs actual result, and reproducibility. Do not include confidential content. Add a failing test before fixing the root cause, run all tests, rebuild the HTML, and verify on device.

## Next experiments
1. Interview prospective frontline teams before choosing an industry.
2. Collect authorized manuals and an independently labeled set of realistic, paraphrased and unanswerable questions.
3. Compare keyword baseline, BM25 and compact embedding search; measure hit@1, abstention precision/recall, latency, memory, storage, and transfer size on actual phones.
4. Evaluate a small licensed model through llama.cpp or LiteRT-LM only after checking hardware, model license, and task quality. Compare against offline competitors. No claims of superior performance yet.
5. Gate expansion on observed customer value and device measurements.

Working name is not trademark cleared. No license selected yet; do not assume open-source licensing or distribute confidential packs.
