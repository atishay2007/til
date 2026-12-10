const assert = require("assert");
const { buildPrompt } = require("./prompt_builder");
const { parseSseChunks } = require("./stream_parser");

const msgs = buildPrompt({
  system: "You are a concise study assistant.",
  contextItems: ["BCSE302L covers B+ trees.", "Quiz 2 is next week.", "A".repeat(700)],
  question: "What should I revise?",
  maxContextChars: 100,
});

assert.strictEqual(msgs.length, 2);
assert.strictEqual(msgs[0].role, "system");
assert.ok(msgs[1].content.includes("BCSE302L covers B+ trees."));
assert.ok(!msgs[1].content.includes("AAAA"));

const sse = [
  'data: {"choices":[{"delta":{"content":"Review "}}]}',
  'data: {"choices":[{"delta":{"content":"B+ trees."}}]}',
  "data: [DONE]",
  'data: {"choices":[{"delta":{"content":"ignored"}}]}',
].join("\n");

assert.strictEqual(parseSseChunks(sse), "Review B+ trees.");

console.log("All Stage 15 AI integration tests passed.");
