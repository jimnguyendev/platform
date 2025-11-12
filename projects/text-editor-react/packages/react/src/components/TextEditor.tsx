import React, { forwardRef, useImperativeHandle } from 'react'
import { EditorContent } from '@tiptap/react'
import { useTextEditor, type UseTextEditorOptions } from '../hooks/useTextEditor'
import type { Editor } from '@tiptap/core'

export interface TextEditorProps extends UseTextEditorOptions {
  /** Additional CSS class */
  className?: string
  /** Show toolbar */
  showToolbar?: boolean
  /** Custom toolbar component */
  toolbar?: React.ReactNode
}

export interface TextEditorRef {
  editor: Editor | null
}

/**
 * Main text editor component
 */
export const TextEditor = forwardRef<TextEditorRef, TextEditorProps>(
  ({ className = '', showToolbar = true, toolbar, ...editorOptions }, ref) => {
    const editor = useTextEditor(editorOptions)

    useImperativeHandle(
      ref,
      () => ({
        editor,
      }),
      [editor]
    )

    return (
      <div className={`text-editor ${className}`}>
        {showToolbar && toolbar}
        <EditorContent editor={editor} />
      </div>
    )
  }
)

TextEditor.displayName = 'TextEditor'
