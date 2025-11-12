import React from 'react'

/**
 * Toolbar divider component
 */
export const ToolbarDivider: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <div className={`toolbar-divider ${className}`} role="separator" aria-orientation="vertical" />
}
