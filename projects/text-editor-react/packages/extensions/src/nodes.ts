import { Node, mergeAttributes } from '@tiptap/core'

/**
 * Custom horizontal rule node with styling
 */
export const HorizontalRule = Node.create({
  name: 'horizontalRule',

  addOptions() {
    return {
      HTMLAttributes: {
        class: 'my-4 border-gray-300',
      },
    }
  },

  group: 'block',

  parseHTML() {
    return [{ tag: 'hr' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['hr', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes)]
  },

  addCommands() {
    return {
      setHorizontalRule:
        () =>
        ({ chain }) => {
          return chain()
            .insertContent({ type: this.name })
            .command(({ tr, dispatch }) => {
              if (dispatch) {
                const { parent, pos } = tr.selection.$from
                const posAfter = pos + 1
                const nodeAfter = tr.doc.nodeAt(posAfter)

                if (!nodeAfter) {
                  const node = parent.type.contentMatch.defaultType?.create()

                  if (node) {
                    tr.insert(posAfter, node)
                    tr.setSelection(tr.doc.resolve(posAfter))
                  }
                }

                tr.scrollIntoView()
              }

              return true
            })
            .run()
        },
    }
  },
})

/**
 * Custom callout/alert node
 */
export const Callout = Node.create({
  name: 'callout',

  addOptions() {
    return {
      types: ['info', 'warning', 'error', 'success'],
    }
  },

  group: 'block',

  content: 'block+',

  addAttributes() {
    return {
      type: {
        default: 'info',
        parseHTML: (element) => element.getAttribute('data-type'),
        renderHTML: (attributes) => {
          return {
            'data-type': attributes.type,
            class: `callout callout-${attributes.type}`,
          }
        },
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-type="callout"]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes), 0]
  },

  addCommands() {
    return {
      setCallout:
        (type: 'info' | 'warning' | 'error' | 'success') =>
        ({ commands }) => {
          return commands.wrapIn(this.name, { type })
        },
      toggleCallout:
        (type: 'info' | 'warning' | 'error' | 'success') =>
        ({ commands }) => {
          return commands.toggleWrap(this.name, { type })
        },
    }
  },
})
