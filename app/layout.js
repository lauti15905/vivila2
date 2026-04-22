export const metadata = {
  title: 'Vivila — Experiencias en Buenos Aires',
  description: 'Tu experiencia ideal en Buenos Aires, armada por IA.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
