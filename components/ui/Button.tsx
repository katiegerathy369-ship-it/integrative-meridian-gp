import { forwardRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  external?: boolean
  isLoading?: boolean
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-[#F7F4EF] border-transparent hover:bg-accent hover:text-white',
  secondary:
    'bg-transparent border-primary text-primary hover:bg-primary hover:text-[#F7F4EF]',
  ghost:
    'bg-transparent border-transparent text-accent hover:text-primary',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-[0.6875rem]',
  md: 'px-6 py-3 text-[0.75rem]',
  lg: 'px-8 py-4 text-[0.8125rem]',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      href,
      external = false,
      isLoading = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses = cn(
      'inline-flex items-center justify-center gap-2',
      'font-body font-medium uppercase tracking-[0.1em] leading-none',
      'rounded-sm border',
      'transition-all duration-300',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      variants[variant],
      sizes[size],
      className
    )

    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={baseClasses}
          >
            {children}
          </a>
        )
      }
      return (
        <Link href={href} className={baseClasses}>
          {children}
        </Link>
      )
    }

    return (
      <button
        ref={ref}
        className={baseClasses}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'
