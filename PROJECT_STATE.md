# EdgeLite — project state (2026-12-06)

Working name, not trademark-cleared. Mission: deliver reliable, useful intelligence on resource-constrained devices. Engineering principle: maximum useful intelligence per megabyte.

## Current status
Main branch is the v0.3 retrieval/optional loopback generation prototype. Its 44 automated tests passed in the recovery environment. Subsequent experiments are experimental snapshots, not integrated releases. The latest standalone intent demo uses curated fictional knowledge packs and requires no neural model. No production Android app, independent customer validation, or verified commercial advantage yet.

## Recorded experiments
- Qwen2.5-0.5B Q4_K_M: 491,400,032 bytes; peak server RSS 605.61 MiB; 7 successful generation requests, but 0/6 complete procedural answers. Generation not approved.
- SmolLM2-135M Q4_0: 91,893,088 bytes; peak server RSS 267.59 MiB; 0/6 complete procedural answers, 0/1 model abstention; all 7 hit output limit. Not approved.
- Zero-model indexed retrieval: 19/20 correct decisions in synthetic logistics, 21/40 across library/office domains.
- Character matching: 17/40; reject as replacement.
- MiniLM int8 ONNX + tokenizer: 23,684,031 bytes, 27/40 correct decisions, median 14.84 ms in Colab. Not final Android size. Fresh domain semantic + basic gate: 36/60 strict task proxy; precise gate post-hoc replay 46/60.
- Curated Intent Engine: 60/60 known development questions, 28/30 developer-authored challenge questions (15/15 procedural, 13/15 unsupported). Two false matches: repair warranty and buying seed from another supplier. Demo: 13,555 bytes. Neither result is independent validation. Procedure scoring means source selection, not completed real tasks.

## Reproduction and recovery
Keep main intact until an experimental branch is reviewed. A separate recovery archive is being assembled from the local snapshots and uploaded Colab reports; its contents are not yet on GitHub. Do not assume earlier chat attachments are permanent. Preserve raw reports unchanged. Never commit model weights, credentials or sensitive customer data. Original v0.3 notebooks include a fixed port; the successful Colab run selected a free port and patched the benchmark locally. Port correction is not yet integrated into main.

## Next action
1. Preserve all experimental source, fixture and report files in the private repository.
2. Fix the two known intent false positives and add regression cases; do not claim generalization from retesting known questions.
3. Obtain a real, authorized low-risk knowledge pack and independently written questions from potential users; freeze these before tuning.
4. Evaluate source correctness, unsupported rejection, useful task completion, latency, download size and memory. Benchmark against ordinary search; include authoring effort and runtime dependencies.
5. Only then select the MVP architecture and test actual offline Android operation.

## Continuity
Use Node.js 22 and Python 3.11+ for local experiments. No paid AI subscription or cloud API is required by the current offline engine. Colab quotas and model downloads may be needed for neural experiments. Keep test commands and data provenance with every experiment. The founder must understand and review the code; do not make production or safety-critical claims.
