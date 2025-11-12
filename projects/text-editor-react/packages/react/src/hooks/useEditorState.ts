import { useEffect, useState } from 'react'
import type { Editor } from '@tiptap/core'

/**
 * Hook to track editor state changes
 */
export function useEditorState(editor: Editor | null) {
  const [isBold, setIsBold] = useState(false)
  const [isItalic, setIsItalic] = useState(false)
  const [isUnderline, setIsUnderline] = useState(false)
  const [isStrike, setIsStrike] = useState(false)
  const [isCode, setIsCode] = useState(false)
  const [isBulletList, setIsBulletList] = useState(false)
  const [isOrderedList, setIsOrderedList] = useState(false)
  const [isTaskList, setIsTaskList] = useState(false)
  const [isBlockquote, setIsBlockquote] = useState(false)
  const [isCodeBlock, setIsCodeBlock] = useState(false)

  useEffect(() => {
    if (!editor) return

    const updateState = () => {
      setIsBold(editor.isActive('bold'))
      setIsItalic(editor.isActive('italic'))
      setIsUnderline(editor.isActive('underline'))
      setIsStrike(editor.isActive('strike'))
      setIsCode(editor.isActive('code'))
      setIsBulletList(editor.isActive('bulletList'))
      setIsOrderedList(editor.isActive('orderedList'))
      setIsTaskList(editor.isActive('taskList'))
      setIsBlockquote(editor.isActive('blockquote'))
      setIsCodeBlock(editor.isActive('codeBlock'))
    }

    editor.on('selectionUpdate', updateState)
    editor.on('transaction', updateState)

    updateState()

    return () => {
      editor.off('selectionUpdate', updateState)
      editor.off('transaction', updateState)
    }
  }, [editor])

  return {
    isBold,
    isItalic,
    isUnderline,
    isStrike,
    isCode,
    isBulletList,
    isOrderedList,
    isTaskList,
    isBlockquote,
    isCodeBlock,
  }
}
