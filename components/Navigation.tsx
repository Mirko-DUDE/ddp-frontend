'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/racconto', label: 'Il Racconto del DDP' },
  { href: '/torneo', label: 'Come Funziona il Torneo' },
  { href: '/albo', label: "Albo d'Oro" },
  { href: '/galleria', label: 'Galleria' },
  { href: '/iscrizione', label: 'Iscrizione' },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-bold">
            DDP
          </Link>
          <ul className="flex space-x-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`hover:text-yellow-400 transition-colors ${
                    pathname === item.href ? 'text-yellow-400 border-b-2 border-yellow-400' : ''
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

