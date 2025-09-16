import { motion } from "framer-motion";
import { Settings, Bot, Plug, BarChart3, Lightbulb, Headphones, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Settings,
    title: "Workflow-Automatisierung",
    description: "Automatisierung von CRM, Buchhaltung, Marketing und anderen wiederkehrenden Geschäftsprozessen",
    color: "text-primary",
    bgColor: "bg-primary/10",
    delay: 0.1,
  },
  {
    icon: Bot,
    title: "Individuelle AI-Lösungen",
    description: "Entwicklung maßgeschneiderter KI-Agenten, Chatbots und Entscheidungshelfer für Ihr Unternehmen",
    color: "text-chart-2",
    bgColor: "bg-chart-2/10",
    delay: 0.2,
  },
  {
    icon: Plug,
    title: "Integrationen & APIs",
    description: "Verbindung Ihrer Tools wie Slack, Zapier, Microsoft 365 für nahtlose Workflows",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    delay: 0.3,
  },
  {
    icon: BarChart3,
    title: "Datenanalyse & Monitoring",
    description: "Echtzeit-Dashboards, Reports und Performance-Tracking für datenbasierte Entscheidungen",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    delay: 0.4,
  },
  {
    icon: Lightbulb,
    title: "Prozessberatung",
    description: "Strategische Beratung zur Identifikation und Optimierung automatisierbarer Geschäftsprozesse",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    delay: 0.5,
  },
  {
    icon: Headphones,
    title: "Support & Wartung",
    description: "24/7 Premium Support und kontinuierliche Optimierung Ihrer Automatisierungslösungen",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    delay: 0.6,
  },
];

export default function Services() {
  return (
    <section id="leistungen" className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Unsere Leistungen</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Smarte Services, entwickelt mit KI - alles was Sie brauchen um Abläufe zu automatisieren und Produktivität zu steigern
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="bg-card border border-border rounded-xl p-8 card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: service.delay }}
              viewport={{ once: true }}
              data-testid={`service-card-${index}`}
            >
              <div className={`w-16 h-16 ${service.bgColor} rounded-lg flex items-center justify-center mb-6`}>
                <service.icon className={`w-8 h-8 ${service.color}`} />
              </div>
              <h3 className="text-xl font-semibold mb-4" data-testid={`service-title-${index}`}>
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-4" data-testid={`service-description-${index}`}>
                {service.description}
              </p>
              <div className="flex items-center text-primary font-medium cursor-pointer hover:text-primary/80 transition-colors">
                <span>Mehr erfahren</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
