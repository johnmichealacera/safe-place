import React from 'react'
import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'soft'
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl transition-all duration-300',
          {
            'bg-white shadow-lg border border-sage-100':
              variant === 'default',
            'bg-warm-100/50 border border-warm-200':
              variant === 'soft',
          },
          className
        )}
        {...props}
      />
    )
  }
)
Card.displayName = 'Card'
