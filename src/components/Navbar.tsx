import { useState, useEffect } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const navLinks = [
  { label: 'Problem', href: '#problem' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Impact', href: '#impact' },
];

interface NavbarProps {
  onNavigateToDashboard?: () => void;
}

export default function Navbar({ onNavigateToDashboard }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong shadow-[0_1px_3px_rgba(0,0,0,0.06)]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center shadow-[0_4px_12px_rgba(37,99,235,0.18)] group-hover:shadow-[0_6px_16px_rgba(37,99,235,0.24)] transition-shadow">
              <Zap className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[19px] font-bold text-gray-900 tracking-tight">
              NoiSnap<span className="gradient-text"> AI</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="px-3.5 py-2 text-[13.5px] font-medium text-gray-500 hover:text-gray-900 rounded-[10px] hover:bg-gray-50 transition-all tracking-tight">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2.5">
            <a href="#contact" className="text-[13.5px] font-medium text-gray-600 hover:text-gray-900 px-3.5 py-2 rounded-[10px] hover:bg-gray-50 transition-colors tracking-tight">
              Contact
            </a>
            <button onClick={onNavigateToDashboard} className="px-4 py-2.5 text-[13.5px] font-semibold text-white bg-gray-900 rounded-[12px] hover:bg-black shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.16)] hover:-translate-y-px transition-all tracking-tight">
              Open Dashboard
            </button>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-[12px] text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors">
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.8} /> : <Menu className="w-5 h-5" strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass-strong border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-[14px] font-medium text-gray-600 hover:text-gray-900 rounded-[12px] hover:bg-gray-50 transition-all tracking-tight">
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 mt-3">
              <button onClick={() => { setMobileOpen(false); onNavigateToDashboard?.(); }} className="w-full px-4 py-3 text-[14px] font-semibold text-white bg-gray-900 rounded-[12px] shadow-sm">Open Dashboard →</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
