import { useEditor } from '@tiptap/react'
import { getDefaultExtensions } from '@text-editor/extensions'
import type { EditorConfig } from '@text-editor/core'
import type { Editor } from '@tiptap/core'

export interface UseTextEditorOptions extends EditorConfig {
  /** Use minimal extensions instead of default */
  minimal?: boolean
  /** Custom extensions to add */
  customExtensions?: any[]
}

/**
 * Hook to create and manage text editor instance
 */
export function useTextEditor(options: UseTextEditorOptions = {}): Editor | null {
  const {
    content,
    placeholder,
    editable = true,
    autofocus = false,
    minimal = false,
    customExtensions = [],
    onUpdate,
    onCreate,
    onFocus,
    onBlur,
    onDestroy,
    extensions: providedExtensions,
  } = options

  const extensions = providedExtensions ?? [
    ...getDefaultExtensions({ placeholder, enableTypography: !minimal }),
    ...customExtensions,
  ]

  const editor = useEditor({
    extensions,
    content,
    editable,
    autofocus,
    onUpdate,
    onCreate,
    onFocus,
    onBlur,
    onDestroy,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg focus:outline-none',
      },
    },
  })

  return editor
}
