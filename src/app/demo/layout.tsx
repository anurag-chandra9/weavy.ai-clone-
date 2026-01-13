import { ProvidersDemo } from '@/components/providers-demo'

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProvidersDemo>
      {children}
    </ProvidersDemo>
  )
}