/**
 * Parses a URL that is about to be used for an HTTP request and rejects
 * anything that is not a plain http(s) URL (e.g. file:, data:, javascript:)
 * or that embeds credentials.
 */
export const parseHttpUrl = (value: string): URL => {
    const url = new URL(value);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        throw new Error(`Unsupported URL protocol: ${url.protocol}`);
    }

    if (url.username || url.password) {
        throw new Error('URL must not contain embedded credentials');
    }

    return url;
};
