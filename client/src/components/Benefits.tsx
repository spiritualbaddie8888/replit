import { motion } from "framer-motion";
import { TrendingUp, Clock, Shield, Zap } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Echtzeit-Insights",
    description: "Smarte Daten zur richtigen Zeit für bessere Entscheidungen",
    color: "text-primary",
    bgColor: "bg-primary/10",
    delay: 0.1,
  },
  {
    icon: Clock,
    title: "Zeit- & Kostenersparnis",
    description: "Weniger manuelle Arbeit, schlankere Prozesse",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    delay: 0.2,
  },
  {
    icon: Shield,
    title: "Fehlerreduktion",
    description: "Automatisierte Abläufe = weniger menschliches Versagen",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    delay: 0.3,
  },
  {
    icon: Zap,
    title: "Skalierbarkeit",
    description: "Systeme wachsen mit deinem Business",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    delay: 0.4,
  },
];

export default function Benefits() {
  return (
    <section id="vorteile" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Warum setzt man auf<br/>Automationen mit uns?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Alles was Sie brauchen, um zu automatisieren, optimieren und skalieren
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="bg-card border border-border rounded-xl p-8 card-hover"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: benefit.delay }}
              viewport={{ once: true }}
              data-testid={`benefit-card-${index}`}
            >
              <div className={`w-16 h-16 ${benefit.bgColor} rounded-lg flex items-center justify-center mb-6`}>
                <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-4" data-testid={`benefit-title-${index}`}>
                {benefit.title}
              </h3>
              <p className="text-muted-foreground" data-testid={`benefit-description-${index}`}>
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
