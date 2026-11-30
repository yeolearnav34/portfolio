type PrismProps = {
  className?: string
}

export function Prism({ className = '' }: PrismProps) {
  return (
    <div className={`prism ${className}`.trim()}>
      <div className="prism-spin">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}
