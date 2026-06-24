import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "marki",
  description: "Sistema generado con ArcForge",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
