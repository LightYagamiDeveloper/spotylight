/**
 * Compares two strings without leaking their length or content through
 * early-exit timing differences.
 */
export const timingSafeEqual = (a: string, b: string): boolean => {
    const maxLength = Math.max(a.length, b.length);
    let diff = a.length ^ b.length;

    for (let i = 0; i < maxLength; i += 1) {
        diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
    }

    return diff === 0;
};
