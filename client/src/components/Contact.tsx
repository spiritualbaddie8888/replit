import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Clock, Calendar, Shield, NotebookPen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  privacyConsent: boolean;
}

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    privacyConsent: false,
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", {
        ...data,
        privacyConsent: data.privacyConsent ? "true" : "false",
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Anfrage gesendet!",
        description: data.message,
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        message: "",
        privacyConsent: false,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Fehler beim Senden",
        description: error.message || "Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim()) {
      toast({
        title: "Fehlende Angaben",
        description: "Bitte füllen Sie mindestens Name und E-Mail aus.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.privacyConsent) {
      toast({
        title: "Datenschutzerklärung",
        description: "Sie müssen der Datenschutzerklärung zustimmen.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <section id="kontakt" className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Bereit für smarte Prozesse?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Lassen Sie uns gemeinsam Ihre Automatisierungsreise beginnen
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Kostenloses Erstgespräch anfragen</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <Input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      placeholder="Ihr Name"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Unternehmen</label>
                    <Input
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      placeholder="Firmenname"
                      data-testid="input-company"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">E-Mail Adresse *</label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="ihre.email@beispiel.de"
                    data-testid="input-email"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Telefonnummer</label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="+49 (0) 123 456789"
                    data-testid="input-phone"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Nachricht</label>
                  <Textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="Beschreiben Sie kurz Ihre Automatisierungsanforderungen..."
                    data-testid="textarea-message"
                  />
                </div>
                
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="privacy-consent"
                    checked={formData.privacyConsent}
                    onCheckedChange={(checked) => handleInputChange('privacyConsent', checked as boolean)}
                    required
                    data-testid="checkbox-privacy"
                  />
                  <label htmlFor="privacy-consent" className="text-sm text-muted-foreground">
                    Ich stimme der <a href="#" className="text-primary hover:underline">Datenschutzerklärung</a> zu und bin damit einverstanden, dass meine Daten zur Bearbeitung meiner Anfrage gespeichert werden (DSGVO konform). *
                  </label>
                </div>
                
                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-4 rounded-lg font-semibold text-lg transition-colors"
                  data-testid="button-submit-contact"
                >
                  <NotebookPen className="w-5 h-5 mr-3" />
                  {contactMutation.isPending ? "Wird gesendet..." : "Anfrage senden"}
                </Button>
              </form>
            </div>
          </motion.div>
          
          {/* Contact Info & Calendar */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-card border border-border rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-6">Direkte Kontaktaufnahme</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">E-Mail</p>
                      <p className="text-muted-foreground" data-testid="text-email">info@automateflow.de</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-chart-2/10 rounded-lg flex items-center justify-center mr-4">
                      <Phone className="w-6 h-6 text-chart-2" />
                    </div>
                    <div>
                      <p className="font-medium">Telefon</p>
                      <p className="text-muted-foreground" data-testid="text-phone">+49 (0) 30 12345678</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-chart-4/10 rounded-lg flex items-center justify-center mr-4">
                      <Clock className="w-6 h-6 text-chart-4" />
                    </div>
                    <div>
                      <p className="font-medium">Antwortzeit</p>
                      <p className="text-muted-foreground" data-testid="text-response-time">Innerhalb von 24 Stunden</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Quick Calendar Booking */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-card border border-border rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-4">Sofortiger Termin</h3>
                <p className="text-muted-foreground mb-6">Buchen Sie direkt einen 30-minütigen Beratungstermin</p>
                <Button 
                  className="w-full btn-secondary text-white py-4 rounded-lg font-semibold text-lg"
                  data-testid="button-calendar-booking"
                >
                  <Calendar className="w-5 h-5 mr-3" />
                  Termin online buchen
                </Button>
                
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    <Shield className="w-4 h-4 text-primary mr-2 inline" />
                    100% kostenlos & unverbindlich
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
