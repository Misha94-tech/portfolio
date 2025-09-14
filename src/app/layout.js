import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Micha Portfolio',
  description: 'My personal portfolio website',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        <header className="bg-blue-600 text-white p-4">
          <nav className="flex justify-center gap-8">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main>{children}</main>

        <footer className="bg-gray-200 text-center p-4 mt-8">
          © 2025 Micha
        </footer>
      </body>
    </html>
  )
}

