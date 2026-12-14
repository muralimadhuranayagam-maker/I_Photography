import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from "@react-email/components";

export interface ClientAutoReplyEmailProps {
  name: string;
  eventType: string;
  locale: "en" | "ta";
}

export function ClientAutoReplyEmail({
  name,
  eventType,
  locale,
}: ClientAutoReplyEmailProps) {
  const isTa = locale === "ta";
  return (
    <Html lang={locale}>
      <Head />
      <Preview>
        {isTa
          ? "நன்றி — IRAI Photographz உங்கள் விசாரணையைப் பெற்றது."
          : "Thank you — our studio director will respond within 4 hours."}
      </Preview>
      <Body style={{ backgroundColor: "#f5f5f7", fontFamily: "Inter, Arial, sans-serif", padding: "32px 16px" }}>
        <Container style={{ backgroundColor: "#ffffff", borderRadius: "20px", padding: "32px", maxWidth: "540px", margin: "0 auto" }}>
          <Text style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#a8813f", margin: "0 0 8px" }}>
            IRAI PHOTOGRAPHZ · ORDINARY STAYS OUT
          </Text>
          <Heading style={{ fontSize: "24px", fontWeight: 700, color: "#1d1d1f", margin: "0 0 16px" }}>
            {isTa ? `வணக்கம் ${name},` : `Dear ${name},`}
          </Heading>
          <Text style={{ fontSize: "16px", lineHeight: "1.6", color: "#1d1d1f", margin: "0 0 16px" }}>
            {isTa
              ? `உங்கள் "${eventType}" கொண்டாட்டத்திற்கான விசாரணையை IRAI Photographz உடன் பகிர்ந்தமைக்கு மனமார்ந்த நன்றி. எங்கள் ஸ்டுடியோ இயக்குநர் 4 மணி நேரத்திற்குள் உங்களைத் தொடர்பு கொள்வார்.`
              : `Thank you for reaching out about your ${eventType}. Thank you — our studio director will respond within 4 hours with date availability and curated collection details.`}
          </Text>
          <Text style={{ fontSize: "14px", lineHeight: "1.55", color: "#6e6e73", margin: "0 0 24px" }}>
            {isTa
              ? "ஒவ்வொரு தம்பதியருக்கும் முழுக் கலைக் கவனத்தையும் வழங்க, ஒவ்வொரு பருவத்திலும் வரையறுக்கப்பட்ட திருமணங்களை மட்டுமே பதிவு செய்கிறோம்."
              : "We document a limited number of celebrations each season so every couple receives our complete creative devotion."}
          </Text>
          <Hr style={{ borderColor: "#d2d2d7", margin: "24px 0 16px" }} />
          <Text style={{ fontSize: "12px", color: "#86868b", margin: 0 }}>
            IRAI Photographz · Poes Garden, Chennai, Tamil Nadu 600086
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
