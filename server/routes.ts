import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactRequestSchema } from "@shared/schema";
import { sendEmail, generateContactEmailHtml } from "./services/sendgrid";
import rateLimit from "express-rate-limit";

const contactFormLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, // limit each IP to 3 requests per windowMs
  message: { error: "Zu viele Anfragen. Bitte versuchen Sie es in 15 Minuten erneut." },
  standardHeaders: true,
  legacyHeaders: false,
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Contact form submission endpoint
  app.post("/api/contact", contactFormLimit, async (req, res) => {
    try {
      const validatedData = insertContactRequestSchema.parse(req.body);
      
      // Store contact request
      const contactRequest = await storage.createContactRequest(validatedData);
      
      // Send email notification
      const emailSent = await sendEmail({
        to: process.env.CONTACT_EMAIL || "info@automateflow.de",
        from: process.env.FROM_EMAIL || "noreply@automateflow.de",
        subject: `Neue Kontaktanfrage von ${validatedData.name}`,
        html: generateContactEmailHtml(validatedData),
        text: `
Neue Kontaktanfrage:

Name: ${validatedData.name}
E-Mail: ${validatedData.email}
${validatedData.company ? `Unternehmen: ${validatedData.company}` : ''}
${validatedData.phone ? `Telefon: ${validatedData.phone}` : ''}
${validatedData.message ? `Nachricht: ${validatedData.message}` : ''}

Eingegangen am: ${new Date().toLocaleString('de-DE')}
        `.trim(),
      });

      // Send confirmation email to user
      await sendEmail({
        to: validatedData.email,
        from: process.env.FROM_EMAIL || "noreply@automateflow.de",
        subject: "Bestätigung Ihrer Anfrage - AutomateFlow",
        html: `
          <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
              <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #e55e3b;">Vielen Dank für Ihre Anfrage!</h2>
                
                <p>Liebe/r ${validatedData.name},</p>
                
                <p>vielen Dank für Ihr Interesse an AutomateFlow. Wir haben Ihre Anfrage erhalten und werden uns innerhalb von 24 Stunden bei Ihnen melden.</p>
                
                <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                  <h3 style="margin-top: 0; color: #2c3e50;">Ihre Anfrage im Überblick:</h3>
                  <p><strong>Name:</strong> ${validatedData.name}</p>
                  <p><strong>E-Mail:</strong> ${validatedData.email}</p>
                  ${validatedData.company ? `<p><strong>Unternehmen:</strong> ${validatedData.company}</p>` : ''}
                </div>
                
                <p>In der Zwischenzeit können Sie gerne einen direkten Termin in unserem Kalender buchen oder uns unter +49 (0) 30 12345678 anrufen.</p>
                
                <p>Mit freundlichen Grüßen<br/>
                Ihr AutomateFlow Team</p>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666;">
                  <p>AutomateFlow GmbH<br/>
                  E-Mail: info@automateflow.de<br/>
                  Telefon: +49 (0) 30 12345678</p>
                </div>
              </div>
            </body>
          </html>
        `,
        text: `
Liebe/r ${validatedData.name},

vielen Dank für Ihr Interesse an AutomateFlow. Wir haben Ihre Anfrage erhalten und werden uns innerhalb von 24 Stunden bei Ihnen melden.

Ihre Anfrage im Überblick:
Name: ${validatedData.name}
E-Mail: ${validatedData.email}
${validatedData.company ? `Unternehmen: ${validatedData.company}` : ''}

In der Zwischenzeit können Sie gerne einen direkten Termin in unserem Kalender buchen oder uns unter +49 (0) 30 12345678 anrufen.

Mit freundlichen Grüßen
Ihr AutomateFlow Team

---
AutomateFlow GmbH
E-Mail: info@automateflow.de
Telefon: +49 (0) 30 12345678
        `.trim(),
      });

      res.json({ 
        success: true, 
        message: "Ihre Anfrage wurde erfolgreich gesendet. Wir melden uns innerhalb von 24 Stunden bei Ihnen.",
        emailSent 
      });
    } catch (error: any) {
      console.error("Contact form error:", error);
      
      if (error.name === 'ZodError') {
        res.status(400).json({ 
          error: "Ungültige Eingabedaten", 
          details: error.errors 
        });
      } else {
        res.status(500).json({ 
          error: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut." 
        });
      }
    }
  });

  // Get contact requests (for internal use)
  app.get("/api/contact-requests", async (req, res) => {
    try {
      const requests = await storage.getContactRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching contact requests:", error);
      res.status(500).json({ error: "Fehler beim Laden der Anfragen" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
