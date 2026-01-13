'use client'

import { Handle, Position, NodeProps } from 'reactflow'
import { useWorkflowStore } from '@/store/workflow'
import { Button } from '@/components/ui/button'
import { Play, Loader2 } from 'lucide-react'
import { trpc } from '@/lib/trpc'
import { useState } from 'react'

export function LLMNode({ id, data }: NodeProps) {
  const { nodes, edges, updateNode } = useWorkflowStore()
  const [isExecuting, setIsExecuting] = useState(false)
  
  const runLLMMutation = trpc.workflow.runLLM.useMutation()

  const getConnectedInputs = () => {
    const connectedEdges = edges.filter(edge => edge.target === id)
    const inputs: { systemPrompt?: string; userMessage?: string; images?: string[] } = {}

    connectedEdges.forEach(edge => {
      const sourceNode = nodes.find(node => node.id === edge.source)
      if (!sourceNode) return

      switch (edge.targetHandle) {
        case 'system_prompt':
          if (sourceNode.type === 'text') {
            inputs.systemPrompt = sourceNode.data.content || ''
          }
          break
        case 'user_message':
          if (sourceNode.type === 'text') {
            inputs.userMessage = sourceNode.data.content || ''
          } else if (sourceNode.type === 'llm' && sourceNode.data.output) {
            inputs.userMessage = sourceNode.data.output
          }
          break
        case 'images':
          if (sourceNode.type === 'image') {
            inputs.images = [...(inputs.images || []), ...(sourceNode.data.images || [])]
          }
          break
      }
    })

    return inputs
  }

  const handleRun = async () => {
    const inputs = getConnectedInputs()
    
    if (!inputs.userMessage) {
      alert('Please connect a user message input')
      return
    }

    setIsExecuting(true)
    updateNode(id, { isLoading: true })

    try {
      const result = await runLLMMutation.mutateAsync({
        nodeId: id,
        systemPrompt: inputs.systemPrompt,
        userMessage: inputs.userMessage,
        images: inputs.images,
      })

      updateNode(id, { 
        output: result.result,
        isLoading: false 
      })
    } catch (error) {
      console.error('LLM execution failed:', error)
      updateNode(id, { isLoading: false })
      alert('Failed to run LLM. Please check your inputs and try again.')
    } finally {
      setIsExecuting(false)
    }
  }

  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg shadow-sm min-w-[250px] max-w-[400px] hover:border-black transition-colors">
      <div className="flex items-center justify-between p-2 border-b border-gray-200 bg-gray-50">
        <span className="text-xs font-medium text-black uppercase tracking-wider">RUN ANY LLM</span>
        <Button
          size="sm"
          onClick={handleRun}
          disabled={isExecuting || data.isLoading}
          className="bg-black hover:bg-gray-800 text-white h-6 px-2"
        >
          {isExecuting || data.isLoading ? (
            <Loader2 className="w-3 h-3 animate-spin" />
          ) : (
            <Play className="w-3 h-3" />
          )}
        </Button>
      </div>
      
      <div className="p-3">
        <div className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Model: Gemini 2.0 Flash</div>
        
        {data.output && (
          <div className="mt-3 p-3 bg-gray-50 rounded border border-gray-200">
            <div className="text-xs font-medium text-black mb-2 uppercase tracking-wide">Output:</div>
            <div className="text-sm text-gray-800 whitespace-pre-wrap max-h-40 overflow-y-auto">
              {data.output}
            </div>
          </div>
        )}
      </div>

      <div className="absolute left-0 top-[30%] -translate-x-full pr-2 flex items-center">
        <span className="text-[8px] text-blue-500 uppercase tracking-wide whitespace-nowrap">System</span>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="system_prompt"
        style={{ top: '30%' }}
        className="w-3 h-3 bg-blue-500 border-2 border-white"
      />
      
      <div className="absolute left-0 top-[50%] -translate-x-full pr-2 flex items-center">
        <span className="text-[8px] text-green-500 uppercase tracking-wide whitespace-nowrap">User</span>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="user_message"
        style={{ top: '50%' }}
        className="w-3 h-3 bg-green-500 border-2 border-white"
      />
      
      <div className="absolute left-0 top-[70%] -translate-x-full pr-2 flex items-center">
        <span className="text-[8px] text-orange-500 uppercase tracking-wide whitespace-nowrap">Images</span>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        id="images"
        style={{ top: '70%' }}
        className="w-3 h-3 bg-orange-500 border-2 border-white"
      />

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-black border-2 border-white"
      />
    </div>
  )
}
