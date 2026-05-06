import { cn } from '@/lib/utils'

interface SectionTitleProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export default function SectionTitle({ title, subtitle, align = 'left' }: SectionTitleProps) {
  return (
    <div className={cn('space-y-2', align === 'center' ? 'text-center' : 'text-left')}>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-zambia-black md:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mx-auto max-w-3xl text-gray-600">{subtitle}</p> : null}
    </div>
  )
}
