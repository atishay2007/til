const assert = require("assert");
const { calculateAttendance } = require("./attendance");
const { listNotes, addNote } = require("./notes_store");

const safe = calculateAttendance(20, 24);
assert.strictEqual(safe.status, "safe");
assert.strictEqual(safe.canBunk, 2);

const short = calculateAttendance(14, 20);
assert.strictEqual(short.status, "short");
assert.strictEqual(short.needToAttend, 4);

const initialCount = listNotes().length;
addNote({ course: "bcse202l", title: "Graphs Cheatsheet", author: "Atishay", rating: 5 });
assert.strictEqual(listNotes().length, initialCount + 1);
assert.strictEqual(listNotes("BCSE202L").length, 1);

console.log("All Stage 13 VIT Survival Hub tests passed.");
