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
  accentPrimaryOpacity35: '#5BBE0059', // Dimmed version of accentPrimary (35% opacity)   
  accentSecondary: '#25301C', // Dark green — used for text/icons on accentPrimary buttons
  accentTertiary: '#384731', // Mid green — used as an additional color secondary buttons, icons, and other interactive elements
} as const;

export type Priority = 'urgent' | 'high' | 'medium' | 'low' | 'none';

interface PriorityStyle {
  color: string;
  colorOpacity35: string; // The background color set to 35% opacity
  text: string;
}

export const priorityColors: Record<Priority, PriorityStyle> = {
  urgent: { color: '#FF2D55', colorOpacity35: '#FF2D5559', text: '#20060b' },
  high:   { color: '#FF7A00', colorOpacity35: '#FF7A0059', text: '#401f00' },
  medium: { color: '#FFD23F', colorOpacity35: '#FFD23F59', text: '#401f00' },
  low:    { color: '#00B8D9', colorOpacity35: '#00B8D959', text: '#002e37' },
  none:   { color: '#9B8CFF', colorOpacity35: '#9B8CFF59', text: '#272340' },
};

interface TaskStyle {
  banner: string;
  background: string;
  text: string;
}

// Ordered list for sorting tasks by priority (most urgent first)
export const priorityOrder: Priority[] = ['urgent', 'high', 'medium', 'low', 'none'];

/**
 * Helper to get the {background, text} pair for a given priority.
 * Falls back to 'none' styling if an unexpected value is passed.
 */
export function getPriorityStyle(priority: Priority, isDone: boolean): TaskStyle {
  let styling = priorityColors[priority] ?? priorityColors['none'];
  return {
    banner: styling.color,
    background: isDone ? styling.colorOpacity35 : styling.color,
    text: styling.text
  }
}

export const doneTextDecoration = 'line-through';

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
