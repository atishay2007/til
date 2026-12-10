function buildPrompt({ system, contextItems = [], question, maxContextChars = 600 }) {
  if (!question || !question.trim()) {
    throw new Error("question is required");
  }

  let included = [];
  let usedChars = 0;

  for (const item of contextItems) {
    const clean = String(item).trim();
    if (!clean) continue;
    if (usedChars + clean.length > maxContextChars) break;
    included.push(`- ${clean}`);
    usedChars += clean.length;
  }

  const messages = [];
  if (system) {
    messages.push({ role: "system", content: system.trim() });
  }

  const userContent = included.length
    ? `Context:\n${included.join("\n")}\n\nQuestion: ${question.trim()}`
    : question.trim();

  messages.push({ role: "user", content: userContent });
  return messages;
}

module.exports = { buildPrompt };
