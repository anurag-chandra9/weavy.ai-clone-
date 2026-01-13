'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useWorkflowStore } from '@/store/workflow'
import { 
  Type, 
  Image, 
  Brain, 
  Search, 
  ChevronLeft, 
  ChevronRight,
  Plus
} from 'lucide-react'

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const addNode = useWorkflowStore((state) => state.addNode)

  const createNode = (type: 'text' | 'image' | 'llm') => {
    const id = `${type}-${Date.now()}`
    const position = { 
      x: Math.random() * 300 + 100, 
      y: Math.random() * 300 + 100 
    }

    let data = {}
    switch (type) {
      case 'text':
        data = { content: '', label: 'Text Node' }
        break
      case 'image':
        data = { images: [], label: 'Image Node' }
        break
      case 'llm':
        data = { model: 'gemini-pro', label: 'LLM Node' }
        break
    }

    addNode({
      id,
      type,
      position,
      data,
    })
  }

  const nodeButtons = [
    {
      type: 'text' as const,
      icon: Type,
      label: 'TEXT',
      description: 'Add text input or output'
    },
    {
      type: 'image' as const,
      icon: Image,
      label: 'IMAGE',
      description: 'Upload and process images'
    },
    {
      type: 'llm' as const,
      icon: Brain,
      label: 'RUN ANY LLM',
      description: 'Execute AI models'
    }
  ]

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${
      isCollapsed ? 'w-12' : 'w-80'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!isCollapsed && (
          <div className="flex flex-col">
            <h2 className="text-sm font-medium text-black uppercase tracking-wider">WORKFLOW BUILDER</h2>
            <span className="text-xs text-gray-500 uppercase tracking-wider">ARTISTIC INTELLIGENCE</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1 h-8 w-8 text-gray-400 hover:text-black hover:bg-gray-100"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>

      {!isCollapsed && (
        <>
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search nodes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-gray-200 text-black placeholder-gray-400 focus:border-black"
              />
            </div>
          </div>

          {/* Quick Access */}
          <div className="p-4">
            <h3 className="text-xs font-medium text-gray-500 mb-4 uppercase tracking-wider">QUICK ACCESS</h3>
            <div className="space-y-2">
              {nodeButtons.map((button) => {
                const Icon = button.icon
                return (
                  <Button
                    key={button.type}
                    variant="ghost"
                    className="w-full justify-start h-auto p-4 text-left hover:bg-gray-50 border border-gray-200 hover:border-gray-300 group transition-all duration-200"
                    onClick={() => createNode(button.type)}
                  >
                    <div className="flex items-start gap-3 w-full">
                      <div className="p-2 bg-gray-100 rounded group-hover:bg-gray-200 transition-colors">
                        <Icon className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-xs text-black uppercase tracking-wider">
                          {button.label}
                        </div>
                        <div className="text-xs text-gray-500 mt-1 normal-case tracking-normal">
                          {button.description}
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400 group-hover:text-gray-600 mt-1 transition-colors" />
                    </div>
                  </Button>
                )
              })}
            </div>
          </div>

          {/* AI Models Section */}
          <div className="p-4 border-t border-gray-200">
            <h3 className="text-xs font-medium text-gray-500 mb-4 uppercase tracking-wider">AI MODELS</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-2 rounded bg-gray-50">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-700 uppercase tracking-wide">GEMINI PRO</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded bg-gray-50">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-700 uppercase tracking-wide">GEMINI VISION</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}