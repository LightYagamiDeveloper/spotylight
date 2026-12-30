import path from 'path';
import process from 'process';
import { URL } from 'url';

export let resolveHtmlPath: (htmlFileName: string) => string;

const isSafeRelativePath = (value: string): boolean => {
    if (!value) return false;
    if (path.isAbsolute(value)) return false;
    const normalized = path.normalize(value);
    return !normalized.startsWith('..') && !normalized.includes(`..${path.sep}`);
};

if (process.env.NODE_ENV === 'development') {
    const port = process.env.PORT || 4343;
    resolveHtmlPath = (htmlFileName: string) => {
        const url = new URL(`http://localhost:${port}`);
        url.pathname = htmlFileName;
        return url.href;
    };
} else {
    resolveHtmlPath = (htmlFileName: string) => {
        if (!isSafeRelativePath(htmlFileName)) {
            throw new Error('Invalid html file path');
        }
        const rendererDir = path.resolve(__dirname, '../renderer');
        const resolved = path.resolve(rendererDir, path.normalize(htmlFileName));
        const relative = path.relative(rendererDir, resolved);
        const insideRenderer =
            resolved === rendererDir || resolved.startsWith(rendererDir + path.sep);
        if (!insideRenderer || relative.startsWith('..') || path.isAbsolute(relative)) {
            throw new Error('Invalid html file path');
        }
        return `file://${resolved}`;
    };
}

export const hotkeyToElectronAccelerator = (hotkey: string) => {
    let accelerator = hotkey;

    const replacements = {
        arrowdown: 'Down',
        arrowleft: 'Left',
        arrowright: 'Right',
        arrowup: 'Up',
        mod: 'CmdOrCtrl',
        numpad: 'num',
        numpadadd: 'numadd',
        numpaddecimal: 'numdec',
        numpaddivide: 'numdiv',
        numpadenter: 'numenter',
        numpadmultiply: 'nummult',
        numpadsubtract: 'numsub',
    };

    Object.keys(replacements).forEach((key) => {
        accelerator = accelerator.replace(key, replacements[key as keyof typeof replacements]);
    });

    return accelerator;
};
