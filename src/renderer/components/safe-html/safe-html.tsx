import { createElement, Fragment, type ReactNode } from 'react';

const ALLOWED_TAGS = new Set([
    'a',
    'b',
    'blockquote',
    'br',
    'code',
    'div',
    'em',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'i',
    'img',
    'li',
    'ol',
    'p',
    'pre',
    'rp',
    'rt',
    'ruby',
    'span',
    'strong',
    'u',
    'ul',
]);

const ALLOWED_ATTRS: Record<string, Set<string>> = {
    a: new Set(['href', 'rel', 'target', 'title']),
    img: new Set(['alt', 'src', 'title']),
};

const isSafeUrl = (value: string): boolean => {
    const candidate = value.startsWith('//') ? `https:${value}` : value;
    try {
        const parsed = new URL(candidate);
        return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
        return false;
    }
};

const renderNode = (node: Node, key: string): ReactNode => {
    if (node.nodeType === Node.TEXT_NODE) {
        return node.textContent;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) {
        return null;
    }

    const element = node as HTMLElement;
    const tag = element.tagName.toLowerCase();

    if (!ALLOWED_TAGS.has(tag)) {
        const children = Array.from(element.childNodes).map((child, index) =>
            renderNode(child, `${key}-${index}`),
        );
        return <Fragment key={key}>{children}</Fragment>;
    }

    if (tag === 'br') {
        return <br key={key} />;
    }

    const props: Record<string, string> = { key };
    const allowedAttrs = ALLOWED_ATTRS[tag] ?? new Set<string>();

    for (const attr of Array.from(element.attributes)) {
        const name = attr.name.toLowerCase();
        const value = attr.value;
        if (!allowedAttrs.has(name)) continue;
        if ((name === 'href' || name === 'src') && !isSafeUrl(value)) continue;
        props[name] = value;
    }

    if (tag === 'a') {
        if (props.href?.startsWith('//')) {
            props.href = `https:${props.href}`;
        }
        props.rel = 'noopener noreferrer';
        props.target = '_blank';
    }

    const children = Array.from(element.childNodes).map((child, index) =>
        renderNode(child, `${key}-${index}`),
    );

    return createElement(tag, props, children);
};

export interface SafeHtmlProps {
    html: string;
}

export const SafeHtml = ({ html }: SafeHtmlProps) => {
    if (!html) return null;
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const nodes = Array.from(doc.body.childNodes).map((node, index) =>
        renderNode(node, String(index)),
    );
    return <>{nodes}</>;
};
