import type { Editor } from '@tiptap/core'
import type { Heading } from './types'

/**
 * Extract headings from editor content for table of contents
 */
export function extractHeadings(editor: Editor): Heading[] {
  const headings: Heading[] = []
  const { state } = editor

  state.doc.descendants((node, pos) => {
    if (node.type.name === 'heading') {
      const id = `heading-${headings.length + 1}`
      headings.push({
        id,
        level: node.attrs.level,
        text: node.textContent,
        pos,
      })
    }
  })

  return headings
}

/**
 * Check if editor content is empty
 */
export function isEditorEmpty(editor: Editor): boolean {
  const { doc } = editor.state

  // Check if doc has only one paragraph with no content
  if (doc.childCount === 1) {
    const firstChild = doc.firstChild
    if (firstChild?.type.name === 'paragraph' && firstChild.content.size === 0) {
      return true
    }
  }

  return false
}

/**
 * Get word count from editor
 */
export function getWordCount(editor: Editor): number {
  const text = editor.getText()
  return text.split(/\s+/).filter((word) => word.length > 0).length
}

/**
 * Get character count from editor
 */
export function getCharacterCount(editor: Editor, withSpaces = true): number {
  const text = editor.getText()
  return withSpaces ? text.length : text.replace(/\s/g, '').length
}

/**
 * Convert HTML to plain text
 */
export function htmlToText(html: string): string {
  return html.replace(/<[^>]*>/g, '')
}

/**
 * Truncate text to specified length
 */
export function truncateText(text: string, maxLength: number, suffix = '...'): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - suffix.length) + suffix
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}
