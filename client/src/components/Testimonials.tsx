import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Max Weber",
    role: "CEO, CloudFlow GmbH",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
    quote: "30% Zeitersparnis in Support-Prozessen durch intelligente Automatisierung. Unser Team kann sich endlich auf strategische Aufgaben konzentrieren.",
    metrics: [
      { value: "50%", label: "Kostensenkung" },
      { value: "75%", label: "Produktivität" },
    ],
    delay: 0.1,
  },
  {
    name: "Emily Schmidt",
    role: "Marketing Director, BloomTech",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b739?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
    quote: "Umsatz steigt um 20% durch bessere Lead-Nurturing Automationen. Die KI-gestützten Workflows haben unsere Conversion-Rate revolutioniert.",
    metrics: [
      { value: "60%", label: "ROI Steigerung" },
      { value: "45%", label: "Personalisierung" },
    ],
    delay: 0.2,
  },
  {
    name: "Thomas Müller",
    role: "Operations Manager, Trendify",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
    quote: "40% Steigerung der Kundenbindung durch KI-gestützte Analysen. Die Insights haben unsere Kundenbeziehungen komplett transformiert.",
    metrics: [
      { value: "40%", label: "Engagement" },
      { value: "30%", label: "Wiederkäufer" },
    ],
    delay: 0.3,
  },
];

const companies = ["TechCorp", "InnovateLab", "FutureWorks", "SmartSolutions", "NextGen"];

export default function Testimonials() {
  return (
    <section id="erfolgsgeschichten" className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">So haben Unternehmen profitiert</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Entdecken Sie, wie Unternehmen und Gründer Ergebnisse erzielen
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="bg-card border border-border rounded-xl p-8 card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: testimonial.delay }}
              viewport={{ once: true }}
              data-testid={`testimonial-card-${index}`}
            >
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={`Portrait of ${testimonial.name}`}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                  data-testid={`testimonial-image-${index}`}
                />
                <div>
                  <h4 className="font-semibold" data-testid={`testimonial-name-${index}`}>
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid={`testimonial-role-${index}`}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <blockquote className="text-muted-foreground mb-6" data-testid={`testimonial-quote-${index}`}>
                "{testimonial.quote}"
              </blockquote>
              <div className="flex space-x-6">
                {testimonial.metrics.map((metric, metricIndex) => (
                  <div key={metric.label}>
                    <div className="text-2xl font-bold text-primary" data-testid={`testimonial-metric-value-${index}-${metricIndex}`}>
                      {metric.value}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`testimonial-metric-label-${index}-${metricIndex}`}>
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Trusted Companies */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-muted-foreground mb-8 uppercase tracking-wider">
            Vertraut von führenden Unternehmen
          </p>
          <div className="flex justify-center items-center space-x-8 opacity-40 flex-wrap gap-4">
            {companies.map((company, index) => (
              <div 
                key={company} 
                className="text-2xl font-bold"
                data-testid={`company-${index}`}
              >
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
