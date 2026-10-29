import{ colors, type FontType, fontStyles } from '@todo-app/shared';

const root = document.documentElement;

function setColors() {
    root.style.setProperty('--background', colors.background);
    root.style.setProperty('--surface-header', colors.surfaceHeader);
    root.style.setProperty('--text-on-header', colors.textOnHeader);
    root.style.setProperty('--text-primary', colors.textPrimary);
    root.style.setProperty('--text-secondary', colors.textSecondary);
    root.style.setProperty('--accent-primary', colors.accentPrimary);
    root.style.setProperty('--accent-primary-dim', colors.accentPrimaryOpacity35);
    root.style.setProperty('--accent-secondary', colors.accentSecondary);  
    root.style.setProperty('--accent-tertiary', colors.accentTertiary);
}

/* 
 * The base size is your desired default text size in pixels divided by 16
 */
const baseSize = 14/16 

function getFontSize(size: FontType) {
    return `calc(${fontStyles[size].sizeRatio} * ${baseSize}rem)`;
}

function setFontSize() {
    root.style.setProperty('--title-font', getFontSize('title'));
    root.style.setProperty('--header-font', getFontSize('header'));
    root.style.setProperty('--body-font', getFontSize('body'));
    root.style.setProperty('--small-font', getFontSize('small'));
    root.style.setProperty('--x-small-font', getFontSize('x-small'));
}

export function applyTheme() {
    setColors();
    setFontSize();
}