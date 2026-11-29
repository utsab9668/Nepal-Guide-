import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Nepal Guide Treks & Expedition (P) Ltd. We're here to help plan your perfect Himalayan adventure.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <section className="pt-28 pb-16 bg-forest text-white">
        <div className="container-custom text-center">
          <h1 className="heading-lg mb-3">Contact Us</h1>
          <p className="text-white/70 max-w-lg mx-auto">
            Have questions about your next adventure? Our team is here to help plan your
            perfect Himalayan journey.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Contact info */}
            <div className="space-y-6">

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-forest/10 text-forest shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-forest mb-1">Our Office</h3>
                  <p className="text-sm text-dark/70">Thamel, Kathmandu, Nepal</p>
                </div>
              </div>

              {/* 24hr WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-green-100 text-green-700 shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-forest mb-0.5">24/7 WhatsApp & Calls</h3>
                  <p className="text-xs text-dark/40 mb-1.5">Available any time — emergencies welcome</p>
                  <a
                    href="tel:+9779851029613"
                    className="text-sm font-semibold text-forest hover:text-gold transition-colors block"
                  >
                    +977 985 102 9613
                  </a>
                  <a
                    href="https://wa.me/9779851029613"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-2 bg-green-600 hover:bg-green-700 text-white text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Office phones */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-forest/10 text-forest shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-forest mb-0.5">Office Lines</h3>
                  <p className="text-xs text-dark/40 mb-2">Sun–Fri, 9:00 AM – 6:00 PM (NPT)</p>
                  <a
                    href="tel:+97714512865"
                    className="text-sm text-dark/70 hover:text-forest transition-colors block"
                  >
                    +977-01-4512865
                  </a>
                  <a
                    href="tel:+97714512764"
                    className="text-sm text-dark/70 hover:text-forest transition-colors block mt-0.5"
                  >
                    +977-01-4512764
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-forest/10 text-forest shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-forest mb-1">Email Us</h3>
                  <a
                    href="mailto:info@nepalguidetreks.com"
                    className="text-sm text-dark/70 hover:text-gold transition-colors"
                  >
                    info@nepalguidetreks.com
                  </a>
                  <p className="text-xs text-dark/40 mt-1">We reply within 24 hours</p>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-xl overflow-hidden border border-sand/30 aspect-square">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3532.2!2d85.312!3d27.717277!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fdeba39d06%3A0x7735161feb8c0000!2sNepal+Guide+Treks+%26+Expedition+(P)+Ltd.!5e0!3m2!1sen!2sau!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Nepal Guide Treks & Expedition (P) Ltd. — Thamel, Kathmandu"
                />
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h2 className="heading-md text-forest mb-2">Send Us a Message</h2>
                <p className="text-dark/60 text-sm">
                  Fill in the form and we&apos;ll get back to you within 24 hours with a
                  personalised response.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
