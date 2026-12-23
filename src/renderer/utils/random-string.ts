const charSet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export const randomString = (length?: number) => {
    const size = length ?? 12;
    const randomValues = crypto.getRandomValues(new Uint32Array(size));
    let string = '';
    for (let i = 0; i < size; i += 1) {
        string += charSet[randomValues[i] % charSet.length];
    }
    return string;
};
