export const randomString = (length?: number) => {
    const charSet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const size = length || 12;
    // Soglia per scartare i byte che introdurrebbero bias nel modulo
    const limit = Math.floor(256 / charSet.length) * charSet.length;
    const bytes = new Uint8Array(size);
    let string = '';
    while (string.length < size) {
        crypto.getRandomValues(bytes);
        for (let i = 0; i < bytes.length && string.length < size; i += 1) {
            if (bytes[i] < limit) {
                string += charSet[bytes[i] % charSet.length];
            }
        }
    }
    return string;
};
