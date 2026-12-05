import { RE2JS } from 're2js';

export const compileFilterRegex = (pattern: string): null | RE2JS => {
    if (pattern.length > 256) return null;

    try {
        return RE2JS.compile(pattern, RE2JS.CASE_INSENSITIVE);
    } catch {
        return null;
    }
};
