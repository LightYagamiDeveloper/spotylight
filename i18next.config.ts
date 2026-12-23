import { defineConfig } from 'i18next-cli';

export default defineConfig({
    extract: {
        contextSeparator: '_',
        defaultNS: 'translation',
        defaultValue: (key: string) => key,
        ignore: ['src/node_modules/**', 'src/**/*.prod.js'],
        indentation: 4,
        input: [
            'src/renderer/components/**/*.{js,jsx,ts,tsx}',
            'src/renderer/features/**/*.{js,jsx,ts,tsx}',
            'src/renderer/layouts/**/*.{js,jsx,ts,tsx}',
        ],
        keySeparator: '.',
        nsSeparator: false,
        output: 'src/renderer/i18n/locales/{{language}}.json',
        pluralSeparator: '_',
        primaryLanguage: 'en',
        sort: true,
    },
    locales: ['en'],
});
