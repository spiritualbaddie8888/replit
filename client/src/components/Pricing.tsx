import { motion } from "framer-motion";
import { Check, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: "€1.500",
    period: "/Monat",
    description: "Perfekt für kleine Unternehmen",
    features: [
      "3 Automatisierte Workflows",
      "Basis KI-Assistent Zugang",
      "E-Mail + Slack Integration",
      "Monatliche Performance Reports",
      "E-Mail Support",
    ],
    buttonText: "Jetzt starten",
    buttonVariant: "secondary" as const,
    delay: 0.1,
  },
  {
    name: "Business",
    price: "€3.500",
    period: "/Monat",
    description: "Für wachsende Unternehmen",
    features: [
      "10+ Automatisierte Workflows",
      "Erweiterte KI-Assistent Features",
      "14-tägige Strategie Reviews",
      "CRM + Marketing Tool Integrationen",
      "Priority Support",
    ],
    buttonText: "Angebot einholen",
    buttonVariant: "primary" as const,
    popular: true,
    delay: 0.2,
  },
  {
    name: "Enterprise",
    price: "Individuell",
    period: "",
    description: "Für große Organisationen",
    features: [
      "Unbegrenzte Custom Workflows",
      "Dedicated KI-Strategist",
      "API & Private Integrationen",
      "Echtzeit Performance Dashboards",
      "24/7 Premium Support + SLA",
    ],
    buttonText: "Kontakt aufnehmen",
    buttonVariant: "outline" as const,
    delay: 0.3,
  },
];

export default function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById('kontakt');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="preise" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Unsere Pakete</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Wählen Sie einen Plan, der zu Ihren Zielen passt und skalieren Sie nach Bedarf
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`bg-card rounded-2xl p-8 card-hover relative ${
                plan.popular ? 'border-2 border-primary' : 'border border-border'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: plan.delay }}
              viewport={{ once: true }}
              data-testid={`pricing-card-${index}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Beliebt
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4" data-testid={`pricing-name-${index}`}>
                  {plan.name}
                </h3>
                <div className="text-4xl font-bold mb-2">
                  <span className="text-primary" data-testid={`pricing-price-${index}`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-lg text-muted-foreground font-normal">
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground" data-testid={`pricing-description-${index}`}>
                  {plan.description}
                </p>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li 
                    key={feature} 
                    className="flex items-center"
                    data-testid={`pricing-feature-${index}-${featureIndex}`}
                  >
                    <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors ${
                  plan.buttonVariant === 'primary' 
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                    : plan.buttonVariant === 'secondary'
                    ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
                    : 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                }`}
                variant={plan.buttonVariant === 'primary' ? 'default' : plan.buttonVariant}
                onClick={scrollToContact}
                data-testid={`pricing-button-${index}`}
              >
                {plan.buttonText}
              </Button>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-muted-foreground">
            <Heart className="w-4 h-4 text-primary mr-2 inline" />
            Wir spenden 2% Ihrer Mitgliedschaft für das Wohlergehen von Kindern
          </p>
        </motion.div>
      </div>
    </section>
  );
}
