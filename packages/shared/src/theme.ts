/**
 * Shared design tokens for the to-do app.
 * Used by both the React Native (Expo) mobile app and the React/Vite web app.
 */

export const colors = {
  // App surfaces
  background: '#E6F1FB',   // pale blue — main screen background
  surfaceHeader: '#85B7EB', // mid blue — header & footer bars
  textOnHeader: '#042C53', // dark blue — header title, section labels

  // Neutral text/UI
  textPrimary: '#1D1B20',
  textSecondary: '#49454F',

  // Accent colors
  accentPrimary: '#5BBE00', // Bright green — used for buttons, icons, and other interactive elements
  accentPrimaryDim: '#5BBE0059', // Dimmed version of accentPrimary (35% opacity)   
  accentSecondary: '#25301C', // Dark green — used for text/icons on accentPrimary buttons
  accentTertiary: '#384731', // Mid green — used as an additional color secondary buttons, icons, and other interactive elements
} as const;

export type Priority = 'urgent' | 'high' | 'medium' | 'low' | 'none';

interface PriorityStyle {
  banner: string;
  background: string;
  text: string;
}

export const priorityColors: Record<Priority, PriorityStyle> = {
  urgent: { banner: '#FF2D55', background: '#FF2D55', text: '#20060b' },
  high:   { banner: '#FF7A00', background: '#FF7A00', text: '#401f00' },
  medium: { banner: '#FFD23F', background: '#FFD23F', text: '#401f00' },
  low:    { banner: '#00B8D9', background: '#00B8D9', text: '#002e37' },
  none:   { banner: '#9B8CFF', background: '#9B8CFF', text: '#272340' },
};

// Ordered list for sorting tasks by priority (most urgent first)
export const priorityOrder: Priority[] = ['urgent', 'high', 'medium', 'low', 'none'];

/**
 * Helper to get the {background, text} pair for a given priority.
 * Falls back to 'none' styling if an unexpected value is passed.
 */
export function getPriorityStyle(priority: Priority): PriorityStyle {
  return priorityColors[priority] ?? priorityColors.none;
}

export const doneTextDecoration = 'line-through';

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.substring(0, 2), 16),
    g: parseInt(clean.substring(2, 4), 16),
    b: parseInt(clean.substring(4, 6), 16),
  };
}

/**
 * Done-state styling. Fades the task's own priority color down (35% opacity
 * over the background) rather than switching to one flat neutral — so a
 * finished task still hints at what it used to be, just quieter.
 */
export function getDoneStyle(priority: Priority): PriorityStyle {
  const { background, text } = getPriorityStyle(priority);
  const { r, g, b } = hexToRgb(background);
  return {
    banner: background,
    background: `rgba(${r}, ${g}, ${b}, 0.35)`,
    text
  };
}

/**
 * Returns the pill style for a task, accounting for done state.
 * Pass isDone=true to get the dimmed/struck-through version of the
 * task's own priority color instead of the full-strength one.
 */
export function getTaskStyle(priority: Priority, isDone: boolean): PriorityStyle {
  return isDone ? getDoneStyle(priority) : getPriorityStyle(priority);
}

// ----- Font Styling -----------------------------------------

export type FontType = 'title' | 'header' | 'body' | 'small' | 'x-small';

export interface FontStyle {
  sizeRatio: number,
  family: string,
  weights: number[]
}

const fontFamilies: Record<'title' | 'header' | 'body', string> = {
  title: 'Ribeye Marrow',
  header : 'Playfair Display',
  body : 'Schibsted Grotesk'
}

/**
 * Styling information for the different font types used in the application
 */
export const fontStyles: Record<FontType, FontStyle> = {
  'title': {sizeRatio: 32/14, family: fontFamilies.title, weights: [400]},
  'header': {sizeRatio: 24/14, family: fontFamilies.header , weights: [700]}, 
  'body' : {sizeRatio: 1, family: fontFamilies.body, weights: [400, 700]},
  'small' : {sizeRatio: 12/14, family: fontFamilies.body, weights: [400]},
  'x-small' : {sizeRatio: 10/14, family: fontFamilies.body, weights: [400, 700]}
}
