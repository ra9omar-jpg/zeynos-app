interface ZeynosLogoProps {
  height?: number
}

export default function ZeynosLogo({ height = 36 }: ZeynosLogoProps) {
  return (
    <img
      src="/logo.png"
      alt="Zeynos Kebab"
      style={{ height, width: 'auto', objectFit: 'contain', display: 'block' }}
    />
  )
}
