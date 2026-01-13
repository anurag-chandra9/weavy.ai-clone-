import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import { WorkflowCanvas } from '@/components/workflow-canvas'
import { Sidebar } from '@/components/sidebar'
import { WorkflowToolbar } from '@/components/workflow-toolbar'
import { LogoutButton } from '@/components/logout-button'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { InteractiveHomepage } from '@/components/interactive-homepage'

export default function HomePage() {
  return (
    <>
      <SignedOut>
        <InteractiveHomepage />
      </SignedOut>
      
      <SignedIn>
        <div className="h-screen flex flex-col bg-white">
          <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-8">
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
              
              <nav className="hidden md:flex items-center gap-8">
                <Link href="#" className="text-sm text-gray-600 hover:text-black uppercase tracking-wide">COLLECTIVE</Link>
                <Link href="#" className="text-sm text-gray-600 hover:text-black uppercase tracking-wide">ENTERPRISE</Link>
                <Link href="#" className="text-sm text-gray-600 hover:text-black uppercase tracking-wide">PRICING</Link>
                <Link href="#" className="text-sm text-gray-600 hover:text-black uppercase tracking-wide">REQUEST A DEMO</Link>
              </nav>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <UserButton 
                  appearance={{
                    elements: {
                      avatarBox: "w-8 h-8",
                      userButtonPopoverCard: "bg-white border-gray-200",
                      userButtonPopoverActionButton: "text-gray-700 hover:bg-gray-50",
                      userButtonPopoverActionButtonText: "text-gray-700",
                    }
                  }}
                />
                <LogoutButton />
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
      </SignedIn>
    </>
  )
}
