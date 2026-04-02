import test from "node:test";
import assert from "node:assert/strict";
import { assertWorkspaceRole, getSessionContext } from "../auth";

test("owner passes admin guard", () => {
  const session = getSessionContext();
  assert.doesNotThrow(() => assertWorkspaceRole("ADMIN", session));
});

test("member fails owner guard", () => {
  assert.throws(
    () => assertWorkspaceRole("OWNER", { userId: "u1", workspaceId: "w1", role: "MEMBER" }),
    /Insufficient role/
  );
});
