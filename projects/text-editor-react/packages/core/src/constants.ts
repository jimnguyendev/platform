/**
 * Default editor configuration
 */
export const DEFAULT_EDITOR_CONFIG = {
  placeholder: 'Start typing...',
  editable: true,
  autofocus: false,
} as const

/**
 * Keyboard shortcuts
 */
export const KEYBOARD_SHORTCUTS = {
  BOLD: 'Mod-b',
  ITALIC: 'Mod-i',
  UNDERLINE: 'Mod-u',
  STRIKE: 'Mod-Shift-s',
  CODE: 'Mod-e',
  LINK: 'Mod-k',
  HEADING_1: 'Mod-Alt-1',
  HEADING_2: 'Mod-Alt-2',
  HEADING_3: 'Mod-Alt-3',
  BULLET_LIST: 'Mod-Shift-8',
  ORDERED_LIST: 'Mod-Shift-7',
  CODE_BLOCK: 'Mod-Alt-c',
  BLOCKQUOTE: 'Mod-Shift-b',
  HORIZONTAL_RULE: 'Mod-Alt-r',
  UNDO: 'Mod-z',
  REDO: 'Mod-Shift-z',
} as const

/**
 * Default table configuration
 */
export const DEFAULT_TABLE_CONFIG = {
  rows: 3,
  cols: 3,
  withHeaderRow: true,
} as const

/**
 * Supported languages for code blocks
 */
export const CODE_BLOCK_LANGUAGES = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'csharp', label: 'C#' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'swift', label: 'Swift' },
  { value: 'kotlin', label: 'Kotlin' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'scss', label: 'SCSS' },
  { value: 'json', label: 'JSON' },
  { value: 'yaml', label: 'YAML' },
  { value: 'markdown', label: 'Markdown' },
  { value: 'sql', label: 'SQL' },
  { value: 'bash', label: 'Bash' },
] as const

/**
 * Text alignment options
 */
export const TEXT_ALIGN_OPTIONS = ['left', 'center', 'right', 'justify'] as const

/**
 * Heading levels
 */
export const HEADING_LEVELS = [1, 2, 3, 4, 5, 6] as const
