export function remainingCredits(limit, used) {
    if (!Number.isSafeInteger(limit) || !Number.isSafeInteger(used)) {
        throw new TypeError("Use whole-number credits within the safe integer range.");
    }
    if (limit < 0 || used < 0 || used >= limit) {
        throw new RangeError("Usage must be between zero and the limit.");
    }
    return limit - used;
}
