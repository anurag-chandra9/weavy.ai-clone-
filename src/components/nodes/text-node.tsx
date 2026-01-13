'use client'

import { Handle, Position, NodeProps } from 'reactflow'
import { Textarea } from '@/components/ui/textarea'
import { useWorkflowStore } from '@/store/workflow'

export function TextNode({ id, data }: NodeProps) {
  const updateNode = useWorkflowStore((state) => state.updateNode)

  const handleContentChange = (content: string) => {
    updateNode(id, { content })
  }

  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg shadow-sm min-w-[200px] max-w-[300px] hover:border-black transition-colors">
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-purple-500 border-2 border-white"
      />
      
      <div className="flex items-center justify-center p-2 border-b border-gray-200 bg-gray-50">
        <span className="text-xs font-medium text-black uppercase tracking-wider">TEXT</span>
      </div>
      
      <div className="p-3">
        <Textarea
          value={data.content || ''}
          onChange={(e) => handleContentChange(e.target.value)}
          placeholder="Enter text content..."
          className="min-h-[80px] resize-none bg-white border-gray-200 text-black placeholder-gray-400 focus:border-black text-sm"
        />
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-black border-2 border-white"
      />
    </div>
  )
}
