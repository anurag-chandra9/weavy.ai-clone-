'use client'

import { useCallback, useEffect } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ConnectionMode,
  useReactFlow,
  ReactFlowProvider,
  Connection,
  Edge,
  BackgroundVariant,
} from 'reactflow'
import 'reactflow/dist/style.css'

import { useWorkflowStore } from '@/store/workflow'
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts'
import { TextNode } from './nodes/text-node'
import { ImageNode } from './nodes/image-node'
import { LLMNode } from './nodes/llm-node'

const nodeTypes = {
  text: TextNode,
  image: ImageNode,
  llm: LLMNode,
}

const wouldCreateCycle = (connection: Connection, nodes: any[], edges: Edge[]) => {
  const visited = new Set<string>()
  const stack = new Set<string>()
  
  const adjacencyList = new Map<string, string[]>()
  
  edges.forEach(edge => {
    if (!adjacencyList.has(edge.source)) {
      adjacencyList.set(edge.source, [])
    }
    adjacencyList.get(edge.source)!.push(edge.target)
  })
  
  if (connection.source && connection.target) {
    if (!adjacencyList.has(connection.source)) {
      adjacencyList.set(connection.source, [])
    }
    adjacencyList.get(connection.source)!.push(connection.target)
  }
  
  const hasCycle = (nodeId: string): boolean => {
    if (stack.has(nodeId)) return true
    if (visited.has(nodeId)) return false
    
    visited.add(nodeId)
    stack.add(nodeId)
    
    const neighbors = adjacencyList.get(nodeId) || []
    for (const neighbor of neighbors) {
      if (hasCycle(neighbor)) return true
    }
    
    stack.delete(nodeId)
    return false
  }
  
  for (const node of nodes) {
    if (hasCycle(node.id)) return true
  }
  
  return false
}

const isValidConnection = (connection: Connection, nodes: any[], edges: Edge[]) => {
  const sourceNode = nodes.find(node => node.id === connection.source)
  const targetNode = nodes.find(node => node.id === connection.target)
  
  if (!sourceNode || !targetNode) return false
  
  if (connection.source === connection.target) return false
  
  if (wouldCreateCycle(connection, nodes, edges)) return false
  
  if (targetNode.type === 'llm') {
    const { targetHandle } = connection
    
    if (targetHandle === 'system_prompt' || targetHandle === 'user_message') {
      if (sourceNode.type !== 'text' && sourceNode.type !== 'llm') {
        return false
      }
      return true
    }
    
    if (targetHandle === 'images') {
      if (sourceNode.type !== 'image') {
        return false
      }
      return true
    }
    
    return false
  }
  
  if (targetNode.type === 'text') {
    return sourceNode.type === 'llm'
  }
  
  if (targetNode.type === 'image') {
    return sourceNode.type === 'llm'
  }
  
  return false
}

function WorkflowCanvasInner() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect: storeOnConnect,
    setSelectedNodeId,
  } = useWorkflowStore()

  const { fitView } = useReactFlow()
  
  useKeyboardShortcuts()

  const onConnect = useCallback((connection: Connection) => {
    if (isValidConnection(connection, nodes, edges)) {
      storeOnConnect(connection)
    }
  }, [nodes, edges, storeOnConnect])

  const onNodeClick = useCallback((_: React.MouseEvent, node: any) => {
    setSelectedNodeId(node.id)
  }, [setSelectedNodeId])

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null)
  }, [setSelectedNodeId])

  useEffect(() => {
    if (nodes.length > 0) {
      setTimeout(() => fitView(), 100)
    }
  }, [nodes.length, fitView])

  return (
    <div className="w-full h-full bg-gray-50">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        defaultEdgeOptions={{
          style: { stroke: '#000000', strokeWidth: 2 },
          animated: false,
        }}
        fitView
        attributionPosition="bottom-left"
      >
        <Background 
          variant={BackgroundVariant.Dots}
          gap={20} 
          size={1} 
          color="#d1d5db"
        />
        <Controls 
          position="bottom-left"
          className="bg-white border border-gray-200 rounded-lg shadow-sm"
        />
        <MiniMap 
          position="bottom-right"
          className="bg-white border border-gray-200 rounded-lg shadow-sm"
          nodeColor="#000000"
          maskColor="rgba(0, 0, 0, 0.1)"
        />
      </ReactFlow>
    </div>
  )
}

export function WorkflowCanvas() {
  return (
    <ReactFlowProvider>
      <WorkflowCanvasInner />
    </ReactFlowProvider>
  )
}
