import{ type FontType, fontStyles } from '@todo-app/shared';

/* 
 * The base size is your desired default text size in pixels divided by 16
 */
const baseSize = 14/16 

export function getFontSize(size: FontType) {
    return `calc(${fontStyles[size].sizeRatio} * ${baseSize}rem)`;
}