# Text Editor React

A modern, extensible rich text editor built with **React 19** and **Tiptap**. This monorepo contains everything you need to integrate a powerful WYSIWYG editor into your React applications.

## ✨ Features

- 🚀 **React 19 Support** - Built with the latest React features
- 📦 **Modular Architecture** - Pick and choose what you need
- 🎨 **Customizable** - Easy to theme and extend
- ⚡ **Performant** - Optimized for speed and efficiency
- 🔧 **TypeScript** - Fully typed for better DX
- 📝 **Rich Formatting** - Bold, italic, underline, headings, lists, and more
- 🖼️ **Media Support** - Images, tables, code blocks
- 🎯 **Keyboard Shortcuts** - Familiar shortcuts for power users
- 🌙 **Dark Mode** - Built-in dark theme support
- ♿ **Accessible** - ARIA-compliant components

## 📦 Packages

This monorepo contains the following packages:

### `@text-editor/core`
Core types, interfaces, and utilities. Framework-agnostic foundation.

### `@text-editor/extensions`
Tiptap extensions and configurations including:
- Text formatting (bold, italic, underline, strike)
- Headings (H1-H6)
- Lists (bullet, ordered, task)
- Tables
- Code blocks with syntax highlighting
- Images
- Links
- And more...

### `@text-editor/react`
React components and hooks:
- `<TextEditor />` - Main editor component
- `<Toolbar />` - Formatting toolbar
- `<BubbleMenu />` - Context menu on text selection
- `useTextEditor()` - Hook for editor instance
- `useEditorState()` - Hook for tracking editor state

### `@text-editor/themes`
Pre-built CSS themes and styles.

## 🚀 Quick Start

### Installation

```bash
# Using pnpm (recommended)
pnpm add @text-editor/react @text-editor/themes

# Using npm
npm install @text-editor/react @text-editor/themes

# Using yarn
yarn add @text-editor/react @text-editor/themes
```

### Basic Usage

```tsx
import { TextEditor, Toolbar, BubbleMenu } from '@text-editor/react'
import '@text-editor/themes/dist/index.css'
import { useRef } from 'react'

function App() {
  const editorRef = useRef(null)
  const editor = editorRef.current?.editor

  return (
    <div className="text-editor">
      <Toolbar editor={editor} />
      <TextEditor
        ref={editorRef}
        content="<p>Start typing...</p>"
        placeholder="Write something amazing..."
        onUpdate={({ editor }) => {
          console.log(editor.getHTML())
        }}
      />
      <BubbleMenu editor={editor} />
    </div>
  )
}
```

## 📖 Documentation

### TextEditor Component

```tsx
interface TextEditorProps {
  content?: string | object
  placeholder?: string
  editable?: boolean
  autofocus?: boolean | 'start' | 'end' | number
  onUpdate?: (props: { editor: Editor }) => void
  onCreate?: (props: { editor: Editor }) => void
  onFocus?: (props: { editor: Editor; event: FocusEvent }) => void
  onBlur?: (props: { editor: Editor; event: FocusEvent }) => void
  className?: string
}
```

### useTextEditor Hook

```tsx
import { useTextEditor } from '@text-editor/react'

function MyEditor() {
  const editor = useTextEditor({
    content: '<p>Hello world</p>',
    placeholder: 'Type here...',
    onUpdate: ({ editor }) => {
      console.log(editor.getHTML())
    }
  })

  return <EditorContent editor={editor} />
}
```

### Custom Extensions

```tsx
import { useTextEditor } from '@text-editor/react'
import { Color, BackgroundColor } from '@text-editor/extensions'

function MyEditor() {
  const editor = useTextEditor({
    customExtensions: [Color, BackgroundColor]
  })

  return <EditorContent editor={editor} />
}
```

## 🎨 Styling

The editor comes with default styles that you can import:

```tsx
import '@text-editor/themes/dist/index.css'
```

### Custom Styling

You can override the default styles:

```css
.text-editor {
  border: 2px solid #your-color;
  border-radius: 8px;
}

.toolbar-button {
  background: #your-color;
}

.ProseMirror {
  font-family: 'Your Font', sans-serif;
}
```

## 🛠️ Development

### Prerequisites

- Node.js >= 20.0.0
- pnpm >= 9.0.0

### Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd text-editor-react

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run example app
cd examples/basic
pnpm dev
```

### Project Structure

```
text-editor-react/
├── packages/
│   ├── core/              # Core types and utilities
│   ├── extensions/        # Tiptap extensions
│   ├── react/             # React components
│   └── themes/            # CSS themes
├── examples/
│   └── basic/             # Basic example app
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── tsconfig.json
```

### Available Scripts

```bash
pnpm build      # Build all packages
pnpm dev        # Run all packages in watch mode
pnpm lint       # Lint all packages
pnpm format     # Format code with Prettier
pnpm clean      # Clean build artifacts
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tiptap](https://tiptap.dev/) - The headless editor framework
- [ProseMirror](https://prosemirror.net/) - The foundation
- [React](https://react.dev/) - The UI library

## 📞 Support

For questions and support, please open an issue in the GitHub repository.

---

**Built with ❤️ using React 19 and Tiptap**
