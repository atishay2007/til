const assert = require("assert");
const { hashPassword, verifyPassword } = require("./password");
const { signToken, verifyToken } = require("./jwt");

const hashed = hashPassword("campus-secret-123");
assert.strictEqual(verifyPassword("campus-secret-123", hashed), true);
assert.strictEqual(verifyPassword("wrong-password", hashed), false);

const secret = "dev-signing-secret";
const token = signToken({ userId: 42, role: "student" }, secret, 60);
const claims = verifyToken(token, secret);
assert.strictEqual(claims.userId, 42);
assert.strictEqual(claims.role, "student");

const tampered = token.slice(0, -1) + (token.endsWith("a") ? "b" : "a");
assert.strictEqual(verifyToken(tampered, secret), null);

const expired = signToken({ userId: 42 }, secret, -5);
assert.strictEqual(verifyToken(expired, secret), null);

console.log("All auth tests passed.");
