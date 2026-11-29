import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FadeIn from "@/components/animations/FadeIn";

export const metadata = {
  title: "Privacy Policy",
  description: "How Nepal Guide Treks & Expedition (P) Ltd. collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <section className="pt-28 pb-12 bg-forest text-white">
        <FadeIn className="container-custom">
          <h1 className="heading-lg">Privacy Policy</h1>
          <p className="text-white/70 mt-2">Last updated: January 2025</p>
        </FadeIn>
      </section>

      <section className="section-padding">
        <FadeIn className="container-custom max-w-3xl prose prose-headings:font-heading prose-headings:text-forest prose-a:text-gold">
          <h2>1. Information We Collect</h2>
          <p>
            We collect information you provide directly to us when you submit a booking request,
            enquiry, or newsletter subscription. This includes your name, email address, phone
            number, country of residence, and any travel preferences you share.
          </p>
          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Process and confirm your booking or enquiry</li>
            <li>Communicate with you about your trip</li>
            <li>Send you relevant travel information and offers (with your consent)</li>
            <li>Improve our services and website experience</li>
          </ul>
          <h2>3. Information Sharing</h2>
          <p>
            We do not sell, trade, or otherwise transfer your personal information to third
            parties without your consent, except as required to operate your trip (e.g. sharing
            details with our local guides or permit offices).
          </p>
          <h2>4. Data Security</h2>
          <p>
            We implement appropriate security measures to protect your personal information
            against unauthorized access, alteration, disclosure, or destruction.
          </p>
          <h2>5. Cookies</h2>
          <p>
            Our website uses cookies to enhance your browsing experience. You can disable
            cookies in your browser settings, though this may affect some website functionality.
          </p>
          <h2>6. Contact Us</h2>
          <p>
            If you have questions about this privacy policy, please contact us at{" "}
            <a href="mailto:info@nepalguidetreks.com">info@nepalguidetreks.com</a>.
          </p>
        </FadeIn>
      </section>
      <Footer />
    </>
  );
}
