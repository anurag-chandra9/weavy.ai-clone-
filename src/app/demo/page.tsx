import { WorkflowCanvas } from '@/components/workflow-canvas'
import { Sidebar } from '@/components/sidebar'
import { WorkflowToolbar } from '@/components/workflow-toolbar'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function DemoPage() {
  return (
    <div className="h-screen flex flex-col bg-white">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-black hover:bg-gray-100">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <div className="w-3 h-8 bg-black"></div>
              <div className="w-3 h-8 bg-black"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-black">WEAVY</span>
              <span className="text-xs text-gray-600 uppercase tracking-wider">ARTISTIC INTELLIGENCE</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="px-4 py-2 bg-[#C4FF00] rounded">
            <span className="text-xs text-black font-medium uppercase tracking-wide">Demo Mode - No Authentication Required</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <WorkflowToolbar />
          <WorkflowCanvas />
        </div>
      </div>
    </div>
  )
}
