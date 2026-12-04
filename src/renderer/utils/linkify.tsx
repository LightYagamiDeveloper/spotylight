import { ReactNode } from 'react';

// Inspired by https://github.com/navidrome/navidrome/blob/c530ccf13854e3a840ddf63eef5e2323fbe2827d/ui/src/common/AnchorMe.js
// eslint-disable-next-line security/detect-unsafe-regex -- bounded quantifiers ({1,32}) prevent catastrophic backtracking
const URL_REGEX =
    /((?:https?:\/\/)?(?:[\w-]{1,32}(?:\.[\w-]{1,32})+)(?:\/[\w\-./?%&=][^\s.|]*)?)/g;

export const replaceURLWithHTMLLinks = (text: string) => {
    // eslint-disable-next-line security/detect-non-literal-regexp -- source is derived from a static bounded literal
    const urlRegex = new RegExp(URL_REGEX.source, 'g');
    const matches = text.matchAll(urlRegex);
    const elements: (ReactNode | string)[] = [];
    let lastIndex = 0;

    for (const match of matches) {
        const position = match.index!;

        if (position > lastIndex) {
            elements.push(text.substring(lastIndex, position));
        }

        const link = match[0];
        const prefix = link.startsWith('http') ? '' : 'https://';
        elements.push(
            <a href={prefix + link} key={lastIndex} rel="noopener noreferrer" target="_blank">
                {link}
            </a>,
        );

        lastIndex = position + link.length;
    }

    if (text.length > lastIndex) {
        elements.push(text.substring(lastIndex));
    }

    return elements;
};
