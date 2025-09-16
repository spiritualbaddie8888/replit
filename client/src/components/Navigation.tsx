import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-primary">AutomateFlow</h1>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('leistungen')}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="nav-leistungen"
              >
                Leistungen
              </button>
              <button 
                onClick={() => scrollToSection('prozess')}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="nav-prozess"
              >
                Prozess
              </button>
              <button 
                onClick={() => scrollToSection('erfolgsgeschichten')}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="nav-erfolg"
              >
                Erfolg
              </button>
              <button 
                onClick={() => scrollToSection('preise')}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="nav-preise"
              >
                Preise
              </button>
              <button 
                onClick={() => scrollToSection('kontakt')}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-testid="nav-kontakt"
              >
                Kontakt
              </button>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-foreground"
              data-testid="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card border-b border-border">
            <button 
              onClick={() => scrollToSection('leistungen')}
              className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors w-full text-left"
              data-testid="mobile-nav-leistungen"
            >
              Leistungen
            </button>
            <button 
              onClick={() => scrollToSection('prozess')}
              className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors w-full text-left"
              data-testid="mobile-nav-prozess"
            >
              Prozess
            </button>
            <button 
              onClick={() => scrollToSection('erfolgsgeschichten')}
              className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors w-full text-left"
              data-testid="mobile-nav-erfolg"
            >
              Erfolg
            </button>
            <button 
              onClick={() => scrollToSection('preise')}
              className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors w-full text-left"
              data-testid="mobile-nav-preise"
            >
              Preise
            </button>
            <button 
              onClick={() => scrollToSection('kontakt')}
              className="block px-3 py-2 text-muted-foreground hover:text-foreground transition-colors w-full text-left"
              data-testid="mobile-nav-kontakt"
            >
              Kontakt
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
