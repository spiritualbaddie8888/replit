import { motion } from "framer-motion";
import { Search, TestTube, Code, Rocket } from "lucide-react";

const steps = [
  {
    number: 1,
    icon: Search,
    title: "Analyse & Konzept",
    description: "Wir analysieren Ihre bestehenden Workflows, Tools und Kundendaten um Ineffizienzen und Automatisierungsmöglichkeiten aufzudecken. Jedes System wird für Klarheit kartiert.",
    color: "bg-primary",
    delay: 0.1,
  },
  {
    number: 2,
    icon: TestTube,
    title: "Prototyp & Testing",
    description: "Entwicklung und Test von Prototypen für die identifizierten Automatisierungen. Wir validieren die Lösungen mit Ihrem Team bevor wir in die Vollentwicklung gehen.",
    color: "bg-chart-2",
    delay: 0.2,
  },
  {
    number: 3,
    icon: Code,
    title: "Entwicklung & Integration",
    description: "Umsetzung der finalen Automatisierungslösungen und nahtlose Integration in Ihre bestehende Systemlandschaft. Schulung Ihres Teams inklusive.",
    color: "bg-purple-500",
    delay: 0.3,
  },
  {
    number: 4,
    icon: Rocket,
    title: "Launch & Monitoring",
    description: "Go-Live der Automatisierungen mit kontinuierlichem Monitoring und Optimierung. Wir überwachen Performance-Metriken und passen bei Bedarf an.",
    color: "bg-chart-4",
    delay: 0.4,
  },
];

export default function Process() {
  return (
    <section id="prozess" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Unser schlanker Ablauf</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Alles was Sie brauchen, um zusammenzuarbeiten, zu entwickeln und zu skalieren - alles an einem Ort
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Timeline */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="flex items-start"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: step.delay }}
                viewport={{ once: true }}
                data-testid={`process-step-${index}`}
              >
                <div className={`flex-shrink-0 w-12 h-12 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-lg mr-6`}>
                  {step.number}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-3" data-testid={`process-title-${index}`}>
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`process-description-${index}`}>
                    {step.description}
                  </p>
                </div>
                
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute ml-6 mt-12 w-0.5 h-8 timeline-line"></div>
                )}
              </motion.div>
            ))}
          </div>
          
          {/* Visual Element */}
          <motion.div 
            className="lg:pl-16"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Modern dashboard displaying automated data flows and analytics" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="process-image"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
