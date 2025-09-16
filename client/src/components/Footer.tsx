import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-primary mb-4">AutomateFlow</h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Ihr Partner für intelligente Automatisierung und KI-Lösungen. Wir helfen Unternehmen dabei, effizienter zu werden und nachhaltiges Wachstum zu erzielen.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors"
                data-testid="link-linkedin"
              >
                <i className="fab fa-linkedin"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors"
                data-testid="link-twitter"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors"
                data-testid="link-youtube"
              >
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </motion.div>
          
          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <button 
                  onClick={() => scrollToSection('leistungen')}
                  className="hover:text-foreground transition-colors"
                  data-testid="footer-nav-leistungen"
                >
                  Leistungen
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('prozess')}
                  className="hover:text-foreground transition-colors"
                  data-testid="footer-nav-prozess"
                >
                  Prozess
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('erfolgsgeschichten')}
                  className="hover:text-foreground transition-colors"
                  data-testid="footer-nav-erfolgsgeschichten"
                >
                  Erfolgsgeschichten
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('preise')}
                  className="hover:text-foreground transition-colors"
                  data-testid="footer-nav-preise"
                >
                  Preise
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('kontakt')}
                  className="hover:text-foreground transition-colors"
                  data-testid="footer-nav-kontakt"
                >
                  Kontakt
                </button>
              </li>
            </ul>
          </motion.div>
          
          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-impressum">
                  Impressum
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-datenschutz">
                  Datenschutz
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-agb">
                  AGB
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-cookies">
                  Cookie-Richtlinie
                </a>
              </li>
            </ul>
            
            <div className="mt-6">
              <p className="text-sm text-muted-foreground mb-2">Kontakt</p>
              <p className="text-sm text-muted-foreground" data-testid="footer-email">info@automateflow.de</p>
              <p className="text-sm text-muted-foreground" data-testid="footer-phone">+49 (0) 30 12345678</p>
            </div>
          </motion.div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 AutomateFlow GmbH. Alle Rechte vorbehalten. Made with <Heart className="w-4 h-4 text-primary mx-1 inline" /> in Deutschland.
          </p>
        </div>
      </div>
    </footer>
  );
}
