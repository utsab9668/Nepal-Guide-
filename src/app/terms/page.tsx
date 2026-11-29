import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FadeIn from "@/components/animations/FadeIn";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for booking trips with Nepal Guide Treks & Expedition (P) Ltd..",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <section className="pt-28 pb-12 bg-forest text-white">
        <FadeIn className="container-custom">
          <h1 className="heading-lg">Terms &amp; Conditions</h1>
          <p className="text-white/70 mt-2">Last updated: January 2025</p>
        </FadeIn>
      </section>

      <section className="section-padding">
        <FadeIn className="container-custom max-w-3xl prose prose-headings:font-heading prose-headings:text-forest prose-a:text-gold">
          <h2>1. Booking &amp; Confirmation</h2>
          <p>
            A booking is confirmed when you receive a written confirmation from Nepal Guide
            &amp; Expeditions with your booking reference. Submitting a booking request does
            not guarantee availability until confirmed.
          </p>
          <h2>2. Payment Terms</h2>
          <p>
            A deposit of 20% of the total trip cost is required to confirm your booking. The
            remaining balance is due 30 days before your departure date. Full payment is
            required for bookings made within 30 days of departure.
          </p>
          <h2>3. Cancellation Policy</h2>
          <ul>
            <li>60+ days before departure: Full deposit refunded</li>
            <li>30–59 days before departure: 50% of total trip cost refunded</li>
            <li>15–29 days before departure: 25% of total trip cost refunded</li>
            <li>Less than 15 days before departure: No refund</li>
          </ul>
          <h2>4. Travel Insurance</h2>
          <p>
            Comprehensive travel insurance including emergency evacuation coverage is strongly
            recommended and may be required for certain high-altitude trips. Nepal Guide
            &amp; Expeditions is not liable for costs arising from inadequate insurance.
          </p>
          <h2>5. Health &amp; Fitness</h2>
          <p>
            Participants must be in good physical health suitable for the demands of their
            chosen trip. Nepal Guide Treks &amp; Expedition (P) Ltd. reserves the right to remove any
            participant whose health or conduct endangers themselves or others.
          </p>
          <h2>6. Itinerary Changes</h2>
          <p>
            Itineraries may be altered due to weather, altitude sickness, government
            restrictions, or other circumstances beyond our control. We will always act in
            the best interest of participant safety.
          </p>
          <h2>7. Contact</h2>
          <p>
            For any questions about these terms, contact us at{" "}
            <a href="mailto:info@nepalguidetreks.com">info@nepalguidetreks.com</a>.
          </p>
        </FadeIn>
      </section>
      <Footer />
    </>
  );
}
