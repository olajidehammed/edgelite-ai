# Imoveyra (EdgeLite)

**Resource-efficient, offline-first computing for devices and communities with unreliable connectivity.**

Imoveyra explores how much useful, verifiable computation can be delivered per megabyte. The project prioritizes deterministic tools, local data processing, explicit unsupported-task handling, and optional neural retrieval instead of requiring an always-connected AI service.

[Technical beta](https://broad-dew-a76c.olajidehammed74.workers.dev/) · [Active development branch](https://github.com/olajidehammed/edgelite-ai/tree/v0.4-pilot) · [CI history](https://github.com/olajidehammed/edgelite-ai/actions) · [Maintenance guide](MAINTAINERS.md) · [Report an issue](https://github.com/olajidehammed/edgelite-ai/issues)

**Status:** early engineering research and pilot development, not a production or independently validated system. The first-party baseline is open source under [MIT](LICENSE). Newer pilot artifacts and historical archives require separate review; see [license scope](LICENSE_SCOPE.md) and [third-party inventory](THIRD_PARTY_LICENSES.md).

## What is available today

| Component | Evidence and scope |
| --- | --- |
| Offline retrieval baseline | [Main branch source](engine.js), [unit tests](tests/), [synthetic benchmark](benchmark-results.json) |
| Optional local model adapter | [Loopback adapter](local-model.js); experimental, generated answers unverified |
| Browser technical beta | [Deployment42 report](https://github.com/olajidehammed/edgelite-ai/blob/v0.4-pilot/DEPLOYMENT_RESULTS_42.md); founder-reported 19/19 deployed asset matches |
| Local CSV analysis | [Data43 source](https://github.com/olajidehammed/edgelite-ai/tree/v0.4-pilot/experiments/data43), [Data50 report](https://github.com/olajidehammed/edgelite-ai/blob/v0.4-pilot/DATA_50.md); standalone experiments, not all integrated |
| Document workspace | [Workspace60 report](https://github.com/olajidehammed/edgelite-ai/blob/v0.4-pilot/WORKSPACE_60.md); candidate validation and recovery gaps documented |

The default branch preserves the older reproducible engine. The pilot branch contains newer source and experiment reports; some reports refer to external recovery archives not yet committed. The live beta is not necessarily the latest candidate. No claim of widespread adoption, validated clinical use, general AI accuracy or commercial readiness is made.

## Run the baseline

With Node.js 22, clone this repository and run:

```sh
node --test tests/*.test.js
node build.js
node benchmark.js
```

Open `index.html` in a modern browser. The baseline needs no model downloads or API key. The optional model experiment below has separate prerequisites.

## Maintenance and priorities

Founder and primary maintainer: [Olajide Hammed Abolade](https://github.com/olajidehammed). Near-term work focuses on regression testing, reproducible releases, offline restart and resource measurements, review of pilot dependency licenses and security, and independent user evaluation. See [MAINTAINERS.md](MAINTAINERS.md), [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

GitHub Actions has recorded successful engine-test runs on the pilot branch, including [this run](https://github.com/olajidehammed/edgelite-ai/actions/runs/48901690225). These runs do not validate every experimental component. AI coding assistance is used; tests and human maintainer review remain important.

---

## Historical baseline documentation

The following material describes the older v0.2/v0.3 prototypes and their original limitations, not the current pilot status.

# EdgeLite v0.2 — offline retrieval experiment

Goal: investigate useful computing under connectivity, memory and cost constraints. The demo uses invented logistics procedures. It is not a generative AI model, a validated product, or real operational guidance.

## Try it
Open `index.html` in a current browser. No network, server, API key or paid dependency is needed. Switch between v0.1 and v0.2 using the retrieval method menu. Try `my shipment arrived crushed`, `client dissatisfied`, `quantum mechanics black holes`, and `customer refund amount`. The last exposes an unresolved false match. Verify source records rather than treating retrieval as an answer. Imported data remains in memory until reset or closure. Resource modes are simulated, never actual cloud calls or sensor readings.

## Architecture
`engine.js` retains the original baseline as `createBaselineEngine` and introduces an inverted index with BM25-style term ranking, title/keyword weighting, lexical overlap gating and a small manually authored English alias vocabulary. Aliases are enabled for the fictional demo only by default; custom packs must explicitly opt in via `domainAliases: true`. This is not embedding-based semantic search. Coverage and rank scores are not probabilities. Search may miss paraphrases, mishandle negation and return topical but non-answering records.

## Development
Node.js 22 recommended; no third-party packages required.

```
node build.js
node --test tests/*.test.js
node benchmark.js
```

`template.html` and `engine.js` are bundled into `index.html`. The GitHub Actions workflow runs unit tests. `sample-pack.json` illustrates the pack format (array of unique string ids, title, text, optional keywords). Only import content you are authorized to use. No sensitive or safety-critical data in this prototype.

## Results
32/32 automated tests passed locally using Node 22. Offline Chromium smoke test passed at a 390 px viewport with HTML injected into the page: indexed search, baseline switch, abstention, pack import, reset. Actual file opening and physical Android testing remain unverified. GitHub workflow execution is not verified.

The 28-case synthetic development benchmark contains 21 answerable and seven unanswerable queries. Baseline top-1: 15/21; indexed top-1: 20/21. Both abstained on 5/7 unanswerable queries. Two near-topic false matches persist in both methods; v0.2 misses `network unavailable`. These developer-authored examples overlap with vocabulary development and tests, so results are not independent and cannot demonstrate real-world accuracy. Ambiguous first-ranked correct records count toward top-1; top-1 is not answer correctness. See `benchmark-results.json` for each case.

## Bug reporting and next gate
Record version, device/OS/browser, connection state, reproducible steps, expected and actual result. Exclude private data. Add a regression test, fix on a branch, run tests, rebuild HTML. Next: recruit a potential user, obtain an authorized pack and independently labeled questions; measure retrieval accuracy, false matches, memory, latency and battery on physical devices. Then assess a small licensed embedding or generative model against this baseline. Do not claim AI superiority without evidence.

Working name is not trademark cleared; no license selected. At that checkpoint, private visibility was recommended pending licensing; the first-party baseline is now MIT-licensed (see license scope).

# v0.3 — experimental local model integration

The standalone `index.html` is intentionally unchanged from v0.2 and stays fully offline. The new Node.js command-line adapter optionally calls a separately installed llama.cpp server on IPv4 loopback only. No API key, cloud routing, or external runtime requests from this adapter. Model weights and runtime are NOT bundled. The developer environment cannot resolve Hugging Face, so real generation and hardware measurements are **pending**, not passed. The HTTP integration test uses a simulated response. This is an engineering preview, not a deployable AI assistant.

## Setup (Linux / Chromebook Linux environment / Colab)

Prerequisites: Node.js 22 recommended, git, CMake, C++ toolchain, curl, enough storage for the runtime build and model. CPU build can be slow. See https://github.com/ggml-org/llama.cpp for platform installation or prebuilt binaries. For a CPU build:

```sh
git clone https://github.com/ggml-org/llama.cpp.git
cmake -S llama.cpp -B llama.cpp/build -DGGML_NATIVE=OFF -DGGML_CUDA=OFF -DLLAMA_CURL=OFF
cmake --build llama.cpp/build --config Release --target llama-server -j 2
curl -fL --retry 2 -o qwen2.5-0.5b-instruct-q4_k_m.gguf https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf
./llama.cpp/build/bin/llama-server -m qwen2.5-0.5b-instruct-q4_k_m.gguf --host 127.0.0.1 --port 8080 -c 2048 -ngl 0 -t 2 -np 1
```

Use another terminal in the EdgeLite project folder:

```sh
node --test tests/*.test.js
node ask.js 'What if a package is damaged?'
node ask.js --model 'What if a package is damaged?'
node model-benchmark.js
```

The model call is opt-in; the original source remains available, ambiguous/no-match questions skip generation, long prompts skip generation, and model failures fall back to retrieval. A prompt asking the model to abstain does not prevent all hallucinations or prompt injection. Generated answers are explicitly unverified and must be checked against the original source. Do not use confidential or safety-critical data. No general chat, automatic resource measurements, Android integration, or demonstrated performance gain from the model yet.

Model card: https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF . Check upstream model/runtime licenses before distribution; no model weights are redistributed here. The included evaluation queries are development examples, not held-out data. Record model identity, runtime commit, model file checksum, hardware, latency, tokens and manually graded accuracy before comparing systems.
