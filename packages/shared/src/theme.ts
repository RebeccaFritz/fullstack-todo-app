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
} as const;

export type Priority = 'urgent' | 'high' | 'medium' | 'low' | 'none';

interface PriorityStyle {
  background: string;
  text: string;
}

export const priorityColors: Record<Priority, PriorityStyle> = {
  urgent: { background: '#FF2D55', text: '#FFFFFF' },
  high:   { background: '#FF7A00', text: '#FFFFFF' },
  medium: { background: '#FFD23F', text: '#412402' },
  low:    { background: '#00B8D9', text: '#042C53' },
  none:   { background: '#9B8CFF', text: '#FFFFFF' },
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

// Darker text color per priority, used on the dimmed "done" pill background
// (the bright priority text color is too low-contrast once the pill is faded).
const doneTextColors: Record<Priority, string> = {
  urgent: '#7A1E33',
  high: '#7A3D14',
  medium: '#6B4E10',
  low: '#1E5A66',
  none: '#4A4470',
};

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
  const { background } = getPriorityStyle(priority);
  const { r, g, b } = hexToRgb(background);
  return {
    background: `rgba(${r}, ${g}, ${b}, 0.35)`,
    text: doneTextColors[priority] ?? doneTextColors.none,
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