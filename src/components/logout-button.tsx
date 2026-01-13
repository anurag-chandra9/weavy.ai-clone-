'use client'

import { useClerk } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'
import { LogOut } from 'lucide-react'

export function LogoutButton() {
  const { signOut } = useClerk()

  const handleLogout = () => {
    signOut()
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleLogout}
      className="text-gray-600 hover:text-black hover:bg-gray-100 uppercase text-xs tracking-wide"
    >
      <LogOut className="w-4 h-4 mr-2" />
      Logout
    </Button>
  )
}