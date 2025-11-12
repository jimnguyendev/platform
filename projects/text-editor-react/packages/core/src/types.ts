import type { Editor, Content, SingleCommands } from '@tiptap/core'
import type { ParseOptions } from '@tiptap/pm/model'

/**
 * Text editor handler interface
 */
export interface TextEditorHandler {
  insertText: (html: string) => void
  insertMarkup: (markup: string) => void
  insertTable: (options?: { rows?: number; cols?: number; withHeaderRow?: boolean }) => void
  insertCodeBlock: (language?: string) => void
  insertImage: (src: string, alt?: string) => void
  insertLink: (href: string, text?: string) => void
  insertSeparatorLine: () => void
  insertContent: (
    value: Content,
    options?: {
      parseOptions?: ParseOptions
      updateSelection?: boolean
    }
  ) => void
  focus: () => void
  clear: () => void
  getHTML: () => string
  getText: () => string
  getJSON: () => any
  setContent: (content: Content) => void
  isEmpty: () => boolean
}

/**
 * Editor command props
 */
export interface EditorCommandProps {
  editor: Editor
  commands: SingleCommands
}

/**
 * Text format categories
 */
export enum TextFormatCategory {
  Heading = 'heading',
  TextDecoration = 'text-decoration',
  Link = 'link',
  List = 'list',
  Quote = 'quote',
  Code = 'code',
  Table = 'table',
  Media = 'media',
}

/**
 * Toolbar action definition
 */
export interface ToolbarAction {
  id: string
  label: string
  icon?: string | React.ComponentType
  command: (editor: Editor) => void
  isActive?: (editor: Editor) => boolean
  isDisabled?: (editor: Editor) => boolean
  category: TextFormatCategory
  shortcut?: string
}

/**
 * Editor configuration
 */
export interface EditorConfig {
  content?: Content
  placeholder?: string
  editable?: boolean
  autofocus?: boolean | 'start' | 'end' | number
  extensions?: any[]
  onUpdate?: (props: { editor: Editor }) => void
  onCreate?: (props: { editor: Editor }) => void
  onFocus?: (props: { editor: Editor; event: FocusEvent }) => void
  onBlur?: (props: { editor: Editor; event: FocusEvent }) => void
  onDestroy?: () => void
}

/**
 * Collaboration configuration
 */
export interface CollaborationConfig {
  enabled: boolean
  documentId?: string
  serverUrl?: string
  token?: string
  user?: {
    name: string
    color: string
    avatar?: string
  }
}

/**
 * Heading structure for table of contents
 */
export interface Heading {
  id: string
  level: number
  text: string
  pos: number
}

/**
 * Editor theme
 */
export type EditorTheme = 'light' | 'dark' | 'auto'

/**
 * Export format
 */
export type ExportFormat = 'html' | 'markdown' | 'json' | 'text'
