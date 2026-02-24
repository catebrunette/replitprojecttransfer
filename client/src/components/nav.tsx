import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export function Nav() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/art", label: "Art" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-8 md:px-12 flex justify-between items-center text-foreground mix-blend-multiply">
      <Link href="/" className={`font-serif text-2xl font-bold tracking-tighter transition-all duration-500 ${isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:opacity-70'}`}>
        CB.
      </Link>
      
      <div className={`flex gap-8 font-sans text-sm tracking-widest uppercase font-medium transition-all duration-500 ${isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={`relative py-1 hover:text-primary transition-colors ${location === link.href ? 'text-primary' : 'text-foreground'}`}>
            {link.label}
            {location === link.href && (
              <motion.div 
                layoutId="nav-underline"
                className="absolute bottom-0 left-0 w-full h-[1px] bg-primary"
              />
            )}
          </Link>
        ))}
      </div>
    </nav>
  );
}