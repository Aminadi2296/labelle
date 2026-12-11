import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | La Belle Medspa",
  description: "Privacy Policy for La Belle Medspa website, SMS communications, contact inquiries, and appointment bookings.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        La Belle Medspa respects your privacy. This Privacy Policy explains how we collect, use, and protect personal information submitted through our website, forms, and SMS communications.
      </p>
      <h2>Information We Collect</h2>
      <ul>
        <li>Contact details you voluntarily provide, such as your name, email address, phone number, preferred location, and message.</li>
        <li>Appointment booking details submitted through our online booking form.</li>
        <li>Basic technical information (such as browser type and pages visited) needed to keep the site running reliably.</li>
      </ul>
      <h2>How We Use Your Information</h2>
      <p>
        We use your information solely to respond to inquiries, schedule and confirm consultations or treatments, send appointment reminders and requested text messages, provide customer support, and improve our services. We do not sell your personal information.
      </p>
      <h2>SMS &amp; Mobile Information Privacy</h2>
      <p>
        <strong>
          No mobile details or personally identifiable information will be shared with third parties or affiliates for marketing or promotional purposes.
        </strong>{" "}
        All text messaging originator opt-in data and consent will not be shared with any third parties.
      </p>
      <p>
        By providing your phone number on our website, you agree to receive text messages from La Belle Medspa regarding your inquiries or appointments. Message and data rates may apply. Message frequency may vary. Reply HELP for more information, or reply STOP or UNSUBSCRIBE at any time to opt out.
      </p>
      <h2>Medical Information Disclaimer</h2>
      <p>
        Please do not include sensitive medical details in general website contact forms. Clinical and medical records are handled separately under our{" "}
        <a href="/notice-of-privacy-practices-hipaa" className="text-rose underline">
          HIPAA Notice of Privacy Practices
        </a>
        .
      </p>
      <h2>Contact Us</h2>
      <p>
        To update or request deletion of your contact information, please reach out through our{" "}
        <a href="/contact" className="text-rose underline">
          Contact page
        </a>
        .
      </p>
    </LegalPage>
  );
}
