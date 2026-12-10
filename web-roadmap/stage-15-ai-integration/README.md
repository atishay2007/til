# Stage 15: AI Integration

Zero-dependency Node.js utilities for integrating LLM APIs into web apps:
- `prompt_builder.js`: builds `system`/`user` message arrays while enforcing a character budget on retrieved context
- `stream_parser.js`: parses Server-Sent Events (`data: ...` / `data: [DONE]`) into assembled text output
- `test_ai.js`: unit tests for context truncation and SSE stream parsing

Run tests:
```bash
node test_ai.js
```
