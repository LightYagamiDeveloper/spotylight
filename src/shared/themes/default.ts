import { AppThemeConfiguration } from './app-theme-types';

export const defaultTheme: AppThemeConfiguration = {
    app: {
        'content-max-width': '1800px',
        'overlay-header':
            'linear-gradient(transparent 0%, rgb(0 0 0 / 85%) 100%), var(--theme-background-noise)',
        'overlay-subheader':
            'linear-gradient(180deg, rgb(0 0 0 / 5%) 0%, var(--theme-colors-background) 100%), var(--theme-background-noise)',
        'root-font-size': '16px',
        'scrollbar-handle-active-background': 'rgba(160, 160, 160, 40%)',
        'scrollbar-handle-background': 'rgba(160, 160, 160, 20%)',
        'scrollbar-handle-border-radius': '0',
        'scrollbar-handle-hover-background': 'rgba(160, 160, 160, 60%)',
        'scrollbar-size': '9px',
        'scrollbar-track-active-background': 'transparent',
        'scrollbar-track-background': 'transparent',
        'scrollbar-track-border-radius': '0',
        'scrollbar-track-hover-background': 'transparent',
    },
    colors: {
        background: 'rgb(18, 18, 18)',
        'background-alternate': 'rgb(18, 18, 18)',
        black: 'rgb(0, 0, 0)',
        foreground: 'rgb(255, 255, 255)',
        'foreground-muted': 'rgb(167, 167, 167)',
        primary: 'rgb(59, 228, 119)',
        'state-error': 'rgb(241, 94, 108)',
        'state-info': 'rgb(83, 157, 245)',
        'state-success': 'rgb(59, 228, 119)',
        'state-warning': 'rgb(255, 164, 43)',
        surface: 'rgb(24, 24, 24)',
        'surface-foreground': 'rgb(255, 255, 255)',
        white: 'rgb(255, 255, 255)',
    },
    mode: 'dark',
};
