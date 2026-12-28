export default function Container({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component className={`mx-auto w-full max-w-7xl px-6 sm:px-8 ${className}`.trim()} {...props}>
      {children}
    </Component>
  )
}
