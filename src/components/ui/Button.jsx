// Button component

const BASE =
  'type-label inline-flex cursor-pointer items-center justify-center rounded-button px-6 py-3 transition duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0'

const VARIANTS = {
  primary:
    'bg-secondary text-primary hover:bg-ink hover:shadow-[0_10px_30px_-10px_var(--color-secondary)]',
  outline:
    'border border-ink text-ink hover:bg-ink hover:text-primary hover:shadow-[0_10px_30px_-10px_var(--color-ink)]',
}

export default function Button({
  href,
  variant = 'primary',
  className = '',
  children,
  ...otherProps
}) {
  const classes = `${BASE} ${VARIANTS[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...otherProps}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...otherProps}>
      {children}
    </button>
  )
}
