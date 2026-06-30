
import Link from "next/link"; 

export default function Navbar() {
  return (
    <nav className="w-full flex justify-center bg-white border-b border-zinc-200 py-4 px-6 dark:bg-black dark:border-zinc-800">
      <div className="flex w-full max-w-7xl items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="font-bold text-xl tracking-tight text-zinc-900 dark:text-white">
          LOGO
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Home</Link>
          <Link href="/about" className="hover:text-zinc-900 dark:hover:text-white transition-colors">About</Link>
          <Link href="/services" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Services</Link>
          <Link href="/contact" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Contact</Link>
        </div>

        {/* Auth Actions */}
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link 
            href="/login" 
            className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            Login
          </Link>
          <Link 
            href="/register" 
            className="bg-zinc-900 dark:bg-white text-white dark:text-black px-4 py-2 rounded-md hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors"
          >
            Register
          </Link>
        </div>

      </div>
    </nav>
  );
}