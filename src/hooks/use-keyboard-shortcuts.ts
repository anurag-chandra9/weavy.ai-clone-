'use client'

import { useEffect } from 'react'
import { useWorkflowStore } from '@/store/workflow'

export function useKeyboardShortcuts() {
  const { undo, redo, deleteNode, selectedNodeId } = useWorkflowStore()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Undo: Cmd/Ctrl + Z
      if ((event.metaKey || event.ctrlKey) && event.key === 'z' && !event.shiftKey) {
        event.preventDefault()
        undo()
        return
      }

      // Redo: Cmd/Ctrl + Shift + Z or Cmd/Ctrl + Y
      if (
        ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key === 'Z') ||
        ((event.metaKey || event.ctrlKey) && event.key === 'y')
      ) {
        event.preventDefault()
        redo()
        return
      }

      // Delete: Delete or Backspace
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedNodeId) {
        event.preventDefault()
        deleteNode(selectedNodeId)
        return
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [undo, redo, deleteNode, selectedNodeId])
}