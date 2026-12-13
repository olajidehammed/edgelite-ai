# Third-party dependency and licensing inventory (draft)

This is an inventory, not a completed license audit or legal opinion. The first-party baseline is now MIT-licensed; see [license scope](LICENSE_SCOPE.md). Pilot and archive review remains pending. Verify exact upstream license files and notices at the pinned revision before distributing anything.

| Component | Role | Upstream |
| --- | --- | --- |
| llama.cpp | Experimental local generation runtime | https://github.com/ggml-org/llama.cpp |
| Qwen2.5-0.5B-Instruct GGUF | Experimental generation | https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF |
| SmolLM2-135M-Instruct GGUF | Experimental generation | https://huggingface.co/bartowski/SmolLM2-135M-Instruct-GGUF |
| all-MiniLM-L6-v2 quantized ONNX | Experimental semantic retrieval | https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2 |
| ONNX Runtime | Neural inference | https://github.com/microsoft/onnxruntime |
| tokenizers | Tokenization | https://github.com/huggingface/tokenizers |
| NumPy | Numeric computation | https://github.com/numpy/numpy |
| Node.js | Development and test runtime | https://github.com/nodejs/node |

The baseline does not bundle model assets. Recovery archives have not all been inspected for embedded assets or notices. Preserve exact model revision, checksums and third-party notices. Obtain permission for real customer knowledge packs. Record source provenance, version, rights and consent. Verify any generated code for licensing concerns and security before commercial use. The EdgeLite working name is not trademark cleared.
