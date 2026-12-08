function calculateAttendance(attended, total, targetPct = 75) {
  if (total <= 0 || attended < 0 || attended > total) {
    throw new Error("Invalid attended/total class counts");
  }

  const currentPct = Number(((attended / total) * 100).toFixed(2));
  const ratio = targetPct / 100;

  if (currentPct >= targetPct) {
    // Max classes b where attended / (total + b) >= ratio
    const canBunk = Math.floor(attended / ratio - total);
    return {
      currentPct,
      status: "safe",
      canBunk: Math.max(0, canBunk),
      needToAttend: 0,
    };
  }

  // Min consecutive classes x where (attended + x) / (total + x) >= ratio
  const needToAttend = Math.ceil((ratio * total - attended) / (1 - ratio));
  return {
    currentPct,
    status: "short",
    canBunk: 0,
    needToAttend: Math.max(0, needToAttend),
  };
}

if (typeof module !== "undefined") {
  module.exports = { calculateAttendance };
}
