'use client'

import { Button } from '@/components/ui/button'
import { useWorkflowStore } from '@/store/workflow'
import { sampleWorkflow } from '@/lib/sample-workflow'
import { 
  Undo2, 
  Redo2, 
  Download, 
  Upload, 
  Trash2, 
  Play,
  FileText
} from 'lucide-react'
import { useRef } from 'react'

export function WorkflowToolbar() {
  const {
    nodes,
    edges,
    setNodes,
    setEdges,
    undo,
    redo,
    history,
    historyIndex,
  } = useWorkflowStore()

  const fileInputRef = useRef<HTMLInputElement>(null)

  const canUndo = historyIndex > 0
  const canRedo = historyIndex < history.length - 1

  const loadSampleWorkflow = () => {
    setNodes(sampleWorkflow.nodes)
    setEdges(sampleWorkflow.edges)
  }

  const clearWorkflow = () => {
    if (confirm('Are you sure you want to clear the entire workflow?')) {
      setNodes([])
      setEdges([])
    }
  }

  const exportWorkflow = () => {
    const workflow = {
      name: 'Exported Workflow',
      nodes,
      edges,
      exportedAt: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(workflow, null, 2)], {
      type: 'application/json'
    })
    
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'workflow.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const importWorkflow = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const workflow = JSON.parse(e.target?.result as string)
        if (workflow.nodes && workflow.edges) {
          setNodes(workflow.nodes)
          setEdges(workflow.edges)
        } else {
          alert('Invalid workflow file format')
        }
      } catch (error) {
        alert('Failed to import workflow file')
      }
    }
    reader.readAsText(file)
    
    // Reset input
    event.target.value = ''
  }

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-2">
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={undo}
          disabled={!canUndo}
          className="h-8 text-gray-600 hover:text-black hover:bg-gray-100 disabled:text-gray-400"
        >
          <Undo2 className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={redo}
          disabled={!canRedo}
          className="h-8 text-gray-600 hover:text-black hover:bg-gray-100 disabled:text-gray-400"
        >
          <Redo2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="w-px h-6 bg-gray-300 mx-2" />

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={loadSampleWorkflow}
          className="h-8 text-gray-600 hover:text-black hover:bg-gray-100 uppercase text-xs tracking-wide"
        >
          <FileText className="w-4 h-4 mr-1" />
          Sample
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearWorkflow}
          className="h-8 text-red-600 hover:text-red-700 hover:bg-red-50 uppercase text-xs tracking-wide"
        >
          <Trash2 className="w-4 h-4 mr-1" />
          Clear
        </Button>
      </div>

      <div className="w-px h-6 bg-gray-300 mx-2" />

      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={exportWorkflow}
          className="h-8 text-gray-600 hover:text-black hover:bg-gray-100 uppercase text-xs tracking-wide"
        >
          <Download className="w-4 h-4 mr-1" />
          Export
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          className="h-8 text-gray-600 hover:text-black hover:bg-gray-100 uppercase text-xs tracking-wide"
        >
          <Upload className="w-4 h-4 mr-1" />
          Import
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={importWorkflow}
          className="hidden"
        />
      </div>

      <div className="flex-1" />

      <div className="flex items-center gap-4">
        <div className="text-xs text-gray-500 uppercase tracking-wide">
          {nodes.length} NODES • {edges.length} CONNECTIONS
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-xs text-gray-600 uppercase tracking-wide">READY</span>
        </div>
      </div>
    </div>
  )
}