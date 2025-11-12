import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import Table from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import Placeholder from '@tiptap/extension-placeholder'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Typography from '@tiptap/extension-typography'
import Highlight from '@tiptap/extension-highlight'
import { common, createLowlight } from 'lowlight'
import type { Extensions } from '@tiptap/core'

const lowlight = createLowlight(common)

/**
 * Get default extensions
 */
export function getDefaultExtensions(options?: {
  placeholder?: string
  enableTypography?: boolean
}): Extensions {
  const { placeholder = 'Start typing...', enableTypography = true } = options || {}

  return [
    StarterKit.configure({
      codeBlock: false, // We'll use CodeBlockLowlight instead
    }),
    Underline,
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Link.configure({
      openOnClick: false,
      HTMLAttributes: {
        class: 'text-blue-600 underline cursor-pointer',
      },
    }),
    Image.configure({
      HTMLAttributes: {
        class: 'rounded-lg max-w-full h-auto',
      },
    }),
    Table.configure({
      resizable: true,
      HTMLAttributes: {
        class: 'border-collapse table-auto w-full',
      },
    }),
    TableRow,
    TableHeader.configure({
      HTMLAttributes: {
        class: 'border border-gray-300 px-4 py-2 bg-gray-100 font-semibold',
      },
    }),
    TableCell.configure({
      HTMLAttributes: {
        class: 'border border-gray-300 px-4 py-2',
      },
    }),
    Placeholder.configure({
      placeholder,
    }),
    CodeBlockLowlight.configure({
      lowlight,
      HTMLAttributes: {
        class: 'rounded-lg bg-gray-900 text-gray-100 p-4 font-mono text-sm',
      },
    }),
    TaskList.configure({
      HTMLAttributes: {
        class: 'list-none',
      },
    }),
    TaskItem.configure({
      HTMLAttributes: {
        class: 'flex items-start',
      },
      nested: true,
    }),
    ...(enableTypography ? [Typography] : []),
    Highlight.configure({
      multicolor: true,
    }),
  ]
}

/**
 * Get minimal extensions (for basic editing)
 */
export function getMinimalExtensions(): Extensions {
  return [
    StarterKit.configure({
      heading: {
        levels: [1, 2, 3],
      },
    }),
    Placeholder.configure({
      placeholder: 'Start typing...',
    }),
  ]
}

/**
 * Get collaboration extensions
 */
export function getCollaborationExtensions(options?: { placeholder?: string }): Extensions {
  // Note: Collaboration extension would be added here
  // For now, we return default extensions
  return getDefaultExtensions(options)
}
