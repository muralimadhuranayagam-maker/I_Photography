import * as React from "react";
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

export interface BookingNotifyEmailProps {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  budget?: string;
  eventDate?: string;
  venue?: string;
  message: string;
  locale: string;
  whatsappReplyUrl: string;
}

export function BookingNotifyEmail({
  name,
  phone,
  email,
  eventType,
  budget,
  eventDate,
  venue,
  message,
  locale,
  whatsappReplyUrl,
}: BookingNotifyEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>
        New {eventType} enquiry from {name}
      </Preview>
      <Body style={{ backgroundColor: "#f5f5f7", fontFamily: "Inter, Arial, sans-serif", padding: "32px 16px" }}>
        <Container style={{ backgroundColor: "#ffffff", borderRadius: "20px", padding: "32px", maxWidth: "560px", margin: "0 auto" }}>
          <Text style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#a8813f", margin: "0 0 8px" }}>
            IRAI PHOTOGRAPHZ · CONCIERGE ENQUIRY
          </Text>
          <Heading style={{ fontSize: "24px", fontWeight: 700, color: "#1d1d1f", margin: "0 0 20px" }}>
            New Booking Inquiry — {name}
          </Heading>

          <Section style={{ backgroundColor: "#f5f5f7", borderRadius: "14px", padding: "18px 20px", marginBottom: "20px" }}>
            <Text style={rowStyle}><strong>Full Name:</strong> {name}</Text>
            <Text style={rowStyle}><strong>Phone:</strong> +91 {phone}</Text>
            <Text style={rowStyle}><strong>Email:</strong> {email}</Text>
            <Text style={rowStyle}><strong>Event Type:</strong> {eventType}</Text>
            <Text style={rowStyle}><strong>Estimated Budget:</strong> {budget || "Not specified"}</Text>
            <Text style={rowStyle}><strong>Event Date:</strong> {eventDate || "Not specified"}</Text>
            <Text style={rowStyle}><strong>Venue &amp; City:</strong> {venue || "Not specified"}</Text>
            <Text style={{ ...rowStyle, marginBottom: 0 }}><strong>Language:</strong> {locale.toUpperCase()}</Text>
          </Section>

          <Text style={{ fontSize: "13px", fontWeight: 600, color: "#6e6e73", margin: "0 0 6px" }}>
            Couple&apos;s Vision
          </Text>
          <Text style={{ fontSize: "15px", lineHeight: "1.55", color: "#1d1d1f", margin: "0 0 24px" }}>
            {message}
          </Text>

          <Button
            href={whatsappReplyUrl}
            style={{
              backgroundColor: "#25D366",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: 600,
              padding: "14px 24px",
              borderRadius: "999px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Reply on WhatsApp
          </Button>

          <Hr style={{ borderColor: "#d2d2d7", margin: "28px 0 16px" }} />
          <Text style={{ fontSize: "12px", color: "#86868b", margin: 0 }}>
            IRAI Photographz · Poes Garden, Chennai · Ordinary Stays Out
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const rowStyle: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "1.5",
  color: "#1d1d1f",
  margin: "0 0 8px",
};
