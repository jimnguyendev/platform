import React from 'react'

export interface ToolbarButtonProps {
  onClick: () => void
  active?: boolean
  disabled?: boolean
  title?: string
  children: React.ReactNode
  className?: string
}

/**
 * Toolbar button component
 */
export const ToolbarButton: React.FC<ToolbarButtonProps> = ({
  onClick,
  active = false,
  disabled = false,
  title,
  children,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`toolbar-button ${active ? 'active' : ''} ${disabled ? 'disabled' : ''} ${className}`}
      data-active={active}
    >
      {children}
    </button>
  )
}
