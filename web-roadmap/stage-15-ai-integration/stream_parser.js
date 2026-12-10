function parseSseChunks(rawStreamText) {
  const tokens = [];
  const lines = rawStreamText.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) continue;

    const payload = trimmed.slice(5).trim();
    if (payload === "[DONE]") break;

    try {
      const parsed = JSON.parse(payload);
      const delta = parsed?.choices?.[0]?.delta?.content;
      if (typeof delta === "string" && delta.length > 0) {
        tokens.push(delta);
      }
    } catch {
      // Skip malformed or partial heartbeat frames
    }
  }

  return tokens.join("");
}

module.exports = { parseSseChunks };
