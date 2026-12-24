import { regenledgerGuard } from "../src/regenledger.mjs";
import assert from "node:assert/strict";

assert.equal(regenledgerGuard({ id: "a", value: 5, limit: 10 }).ok, true);
assert.equal(regenledgerGuard({ id: "a", value: 11, limit: 10 }).ok, false);
console.log("RegenLedger guard OK");
