import{ colors, type FontType, fontStyles } from '@todo-app/shared';

const root = document.documentElement;

export function setColors() {
    root.style.setProperty('--background', colors.background);
    root.style.setProperty('--surface-header', colors.surfaceHeader);
    root.style.setProperty('--text-on-header', colors.textOnHeader);
    root.style.setProperty('--text-primary', colors.textPrimary);
    root.style.setProperty('--text-secondary', colors.textSecondary);
}

/* 
 * The base size is your desired default text size in pixels divided by 16
 */
const baseSize = 14/16 

export function getFontSize(size: FontType) {
    return `calc(${fontStyles[size].sizeRatio} * ${baseSize}rem)`;
}