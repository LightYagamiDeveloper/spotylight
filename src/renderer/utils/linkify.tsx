import { ReactNode } from 'react';

const isWord = (ch: string) => {
    if (!ch) return false;
    const c = ch.charCodeAt(0);
    return (
        (c >= 48 && c <= 57) || // 0-9
        (c >= 65 && c <= 90) || // A-Z
        (c >= 97 && c <= 122) || // a-z
        c === 45 // -
    );
};

const isSpace = (ch: string) =>
    ch === ' ' || ch === '\n' || ch === '\r' || ch === '\t' || ch === '\f';

const isTrailingPunct = (ch: string) =>
    ch === '.' || ch === ',' || ch === '|' || ch === ')' || ch === ']';

const findUrls = (text: string): Array<{ end: number; start: number; value: string }> => {
    const out: Array<{ end: number; start: number; value: string }> = [];
    let i = 0;
    while (i < text.length) {
        const http = text.startsWith('http://', i) || text.startsWith('https://', i);
        let start = i;
        if (!http) {
            // domain start: word chars then dot then word chars
            if (!isWord(text[i])) {
                i += 1;
                continue;
            }
            let j = i;
            while (j < text.length && j - i < 63 && isWord(text[j])) j++;
            if (j >= text.length || text[j] !== '.') {
                i += 1;
                continue;
            }
            // ensure there is a dot+label
            let k = j + 1;
            let sawLabel = false;
            while (k < text.length) {
                const lStart = k;
                while (k < text.length && isWord(text[k])) k++;
                if (k === lStart) break;
                sawLabel = true;
                if (k < text.length && text[k] === '.') {
                    k += 1;
                    continue;
                }
                break;
            }
            if (!sawLabel) {
                i += 1;
                continue;
            }
            start = i;
            i = k;
        } else {
            i += text.startsWith('https://', i) ? 8 : 7;
        }

        // Consume a URL suffix only after the domain.
        let end = i;
        if (!http && text[end] === ':' && text[end + 1] >= '0' && text[end + 1] <= '9') {
            end++;
            while (text[end] >= '0' && text[end] <= '9') end++;
        }
        if (http || text[end] === '/' || text[end] === '?' || text[end] === '#') {
            while (
                end < text.length &&
                !isSpace(text[end]) &&
                (http || (text[end] !== ',' && text[end] !== '|'))
            ) {
                end++;
            }
        }
        // trim trailing punctuation
        while (end > start && isTrailingPunct(text[end - 1])) end--;
        const value = text.slice(start, end);
        if (value.includes('.')) out.push({ end, start, value });
        i = Math.max(end, start + 1);
    }
    return out;
};

export const replaceURLWithHTMLLinks = (text: string) => {
    const matches = findUrls(text);
    const elements: (ReactNode | string)[] = [];
    let lastIndex = 0;

    for (const match of matches) {
        if (match.start < lastIndex) continue;
        if (match.start > lastIndex) {
            elements.push(text.substring(lastIndex, match.start));
        }

        const prefix = match.value.startsWith('http') ? '' : 'https://';
        elements.push(
            <a
                href={prefix + match.value}
                key={lastIndex}
                rel="noopener noreferrer"
                target="_blank"
            >
                {match.value}
            </a>,
        );

        lastIndex = match.end;
    }

    if (text.length > lastIndex) {
        elements.push(text.substring(lastIndex));
    }

    return elements;
};
