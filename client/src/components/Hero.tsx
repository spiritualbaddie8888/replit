import { motion } from "framer-motion";
import { Calendar, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-bg min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-background/20"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-3 h-3 bg-primary rounded-full animate-pulse-glow opacity-60"></div>
      <div className="absolute top-1/3 right-16 w-2 h-2 bg-chart-2 rounded-full animate-pulse-glow opacity-40"></div>
      <div className="absolute bottom-1/4 left-1/4 w-4 h-4 bg-chart-3 rounded-full animate-pulse-glow opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-card/50 border border-border rounded-full text-sm text-muted-foreground mb-6 glass-effect">
            <span className="w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></span>
            NEUE GENERATION AI AUTOMATION PARTNER
          </div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Create, Automate &<br/>
            <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              Innovate
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Wir kümmern uns um Automationen, damit du dich auf Wachstum konzentrieren kannst.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button 
              className="btn-primary px-8 py-4 rounded-lg text-white font-semibold text-lg inline-flex items-center"
              onClick={() => scrollToSection('kontakt')}
              data-testid="button-erstgespraech"
            >
              <Calendar className="w-5 h-5 mr-3" />
              Kostenloses Erstgespräch buchen
            </Button>
            <Button 
              variant="outline"
              className="px-8 py-4 rounded-lg border border-border text-foreground font-semibold text-lg hover:bg-accent transition-colors"
              onClick={() => scrollToSection('leistungen')}
              data-testid="button-mehr-erfahren"
            >
              Mehr erfahren
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </motion.div>
    </section>
  );
}
