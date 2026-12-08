import assert from "node:assert/strict";
import test from "node:test";
import { remainingCredits } from "./budget.mjs";

test("a normal charge leaves the unused credits", () => {
    assert.equal(remainingCredits(10, 4), 6);
});

test("using the exact limit leaves zero credits", () => {
    assert.equal(remainingCredits(10, 10), 0);
});

test("usage above the limit is rejected", () => {
    assert.throws(() => remainingCredits(10, 11), RangeError);
});

test("numeric text is rejected", () => {
    assert.throws(() => remainingCredits(10, "4"), TypeError);
});

test("zero use is valid even for a zero limit", () => {
    assert.equal(remainingCredits(0, 0), 0);
});
