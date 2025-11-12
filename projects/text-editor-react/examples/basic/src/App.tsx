import React, { useState, useRef } from 'react'
import { TextEditor, Toolbar, BubbleMenu, type TextEditorRef } from '@text-editor/react'
import type { Editor } from '@tiptap/core'

function App() {
  const [content, setContent] = useState('<h1>Welcome to Text Editor!</h1><p>Start editing this document.</p>')
  const editorRef = useRef<TextEditorRef>(null)

  const handleUpdate = ({ editor }: { editor: Editor }) => {
    setContent(editor.getHTML())
  }

  const editor = editorRef.current?.editor

  return (
    <div className="app">
      <header className="header">
        <h1>Text Editor - React 19 Demo</h1>
        <p>A modern rich text editor built with React 19 and Tiptap</p>
      </header>

      <main className="main">
        <div className="editor-container">
          <h2>Editor</h2>
          <div className="text-editor">
            <Toolbar editor={editor} />
            <TextEditor
              ref={editorRef}
              content={content}
              onUpdate={handleUpdate}
              placeholder="Start typing..."
              showToolbar={false}
            />
            <BubbleMenu editor={editor} />
          </div>
        </div>

        <div className="output-container">
          <h2>HTML Output</h2>
          <div className="code-block">
            <pre>
              <code>{content}</code>
            </pre>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>Built with ❤️ using React 19 and Tiptap</p>
      </footer>
    </div>
  )
}

export default App
