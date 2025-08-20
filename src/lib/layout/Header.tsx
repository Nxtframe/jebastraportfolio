import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { FiMenu, FiX } from 'react-icons/fi';

// Register GSAP plugins
gsap.registerPlugin(ScrollToPlugin);

const navItems = [
  { name: 'HEADQUARTERS', href: '#home' },
  { name: 'MANIFESTO', href: '#about' },
  { name: 'OPERATIONS', href: '#projects' },
  { name: 'BLOG', href: '#blog' },
  { name: 'CONTACT', href: '#contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'projects', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    // Throttle scroll events for better performance
    let scrollTimeout: ReturnType<typeof setTimeout>;
    const throttledScroll = () => {
      if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
          handleScroll();
          scrollTimeout = null!;
        }, 100);
      }
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });
    
    // Initial check
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      gsap.to(window, {
        duration: 1,
        scrollTo: {
          y: element,
          offsetY: 80,
          autoKill: true
        },
        ease: 'power3.inOut'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#9e0b0e] py-2 shadow-lg' : 'bg-[#cc0000] py-3'
      }`}
      style={{
        backgroundImage: 'linear-gradient(135deg, #9e0b0e 0%, #cc0000 50%, #9e0b0e 100%)',
        borderBottom: '3px solid #ffd700',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
      }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <a
            href="#"
            className="text-2xl font-bold text-[#ffd700] font-serif tracking-tight"
            style={{
              textShadow: '2px 2px 0 #9e0b0e, -1px -1px 0 #9e0b0e, 1px -1px 0 #9e0b0e, -1px 1px 0 #9e0b0e, 1px 1px 0 #9e0b0e',
              fontFamily: '"Times New Roman", Times, serif',
              letterSpacing: '0.1em',
              opacity: 0,
              transform: 'translateX(-20px)',
              animation: 'fadeInLeft 0.5s forwards'
            }}
          >
            <span className="mr-2">☭</span> МИНИСТЕРСТВО ПРАВДЫ
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-0">
            {navItems.map((item, index) => (
              <button
                key={item.name}
                onClick={() => scrollTo(item.href.substring(1))}
                className={`relative px-7 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-100 ${
                  activeSection === item.href.substring(1)
                    ? 'bg-[#6b0000] text-[#ffd700] border-t-2 border-l-2 border-r-2 border-b-2 border-t-[#cc0000] border-l-[#cc0000] border-r-[#330000] border-b-[#330000] shadow-[inset_2px_2px_0_#ffd700,inset_-2px_-2px_0_#330000,0_4px_4px_rgba(0,0,0,0.3)] translate-y-1 scale-105 z-10 text-sm px-8 py-3'
                    : 'bg-[#8b0000] text-[#ffd700] hover:bg-[#9e0b0e] border-t-2 border-l-2 border-r-2 border-b-2 border-t-[#ffd700] border-l-[#ffd700] border-r-[#330000] border-b-[#330000] hover:brightness-110 shadow-[0_6px_0_#330000,0_4px_8px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_0_#330000,0_2px_4px_rgba(0,0,0,0.4)] hover:translate-y-0.5'
                }`}
                style={{
                  opacity: 0,
                  transform: activeSection === item.href.substring(1) ? 'translate(2px, 2px)' : 'translateY(-10px)',
                  animation: `fadeInDown 0.3s forwards ${index * 0.1 + 0.2}s`,
                  letterSpacing: '0.1em',
                  textShadow: '1px 1px 1px rgba(0,0,0,0.8)',
                  fontFamily: '"Arial Black", Arial, sans-serif',
                  textTransform: 'uppercase',
                  fontWeight: '900',
                  background: 'linear-gradient(145deg, #9e0b0e, #6b0000)',
                  borderRadius: '2px',
                  margin: '0 2px',
                  position: 'relative',
                  overflow: 'hidden',
                  zIndex: 1
                }}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#ffd700] hover:text-white focus:outline-none p-2 border border-[#8b0000] bg-[#9e0b0e]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            style={{
              boxShadow: 'inset 0 0 5px rgba(0,0,0,0.3)',
              textShadow: '0 0 2px rgba(0,0,0,0.5)'
            }}
          >
            {mobileMenuOpen ? (
              <FiX className="h-5 w-5" />
            ) : (
              <FiMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden fixed inset-0 bg-[#9e0b0e] z-40 transition-all duration-300 transform ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          backgroundImage: 'linear-gradient(135deg, #9e0b0e 0%, #8b0000 100%)',
          borderLeft: '3px solid #ffd700'
        }}
      >
        <div className="container mx-auto px-4 py-20">
          <nav className="flex flex-col space-y-1 border-t border-[#ffd700]/30 pt-4">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  scrollTo(item.href.substring(1));
                  setMobileMenuOpen(false);
                }}
                className={`font-black uppercase tracking-wider py-3 px-6 transition-all duration-100 text-left ${
                  activeSection === item.href.substring(1)
                    ? 'bg-[#6b0000] text-[#ffd700] border-t-2 border-l-2 border-r-2 border-b-2 border-t-[#cc0000] border-l-[#cc0000] border-r-[#330000] border-b-[#330000] shadow-[inset_2px_2px_0_#ffd700,inset_-2px_-2px_0_#330000,0_4px_4px_rgba(0,0,0,0.3)] translate-y-1 scale-[1.03] z-10 text-base py-4 my-1'
                    : 'bg-[#8b0000] text-[#ffd700] hover:bg-[#9e0b0e] border-t-2 border-l-2 border-r-2 border-b-2 border-t-[#ffd700] border-l-[#ffd700] border-r-[#330000] border-b-[#330000] hover:brightness-110 shadow-[0_6px_0_#330000,0_4px_8px_rgba(0,0,0,0.4)] hover:shadow-[0_4px_0_#330000,0_2px_4px_rgba(0,0,0,0.4)] hover:translate-y-0.5 text-sm'
                }`}
                style={{
                  letterSpacing: '0.1em',
                  textShadow: '1px 1px 1px rgba(0,0,0,0.8)',
                  fontFamily: '"Arial Black", Arial, sans-serif',
                  margin: '6px 0',
                  background: 'linear-gradient(145deg, #9e0b0e, #6b0000)',
                  transform: activeSection === item.href.substring(1) ? 'translate(2px, 2px)' : 'translate(0, 0)'
                }}
              >
                {item.name}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

// Add global styles for animations
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInLeft {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }
  
  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

export default Header;