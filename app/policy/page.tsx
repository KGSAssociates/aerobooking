import { getConfig } from '@/lib/config';

const config = getConfig();

export default function Policy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 20%, rgba(212, 175, 55, 0.3) 0%, transparent 50%),
                             radial-gradient(circle at 80% 80%, rgba(212, 175, 55, 0.2) 0%, transparent 50%)`
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center">
            {/* <div className="inline-block px-6 py-2 bg-yellow-500/20 border border-yellow-500/30 rounded-full text-yellow-400 text-sm font-medium tracking-wide uppercase mb-6">
              Legal Information
            </div> */}
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-200 font-light">
              Last updated: January 16, 2026
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 max-w-4xl">
        {/* Content */}
        <div className="bg-white rounded-2xl shadow-xl p-12 border border-gray-100 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-gray-600 leading-relaxed">
              {config.setup.companyName} ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by {config.setup.companyName} when you visit our website at {config.setup.agencyDomain} or use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">2.1 Personal Information</h3>
                <p className="text-gray-600 leading-relaxed mb-3">
                  We collect personal information you provide to us, including:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  <li>Name, email address, phone number</li>
                  <li>Passport information and travel documents</li>
                  <li>Payment information (credit card details, billing address)</li>
                  <li>Travel preferences and special requests</li>
                  <li>Account credentials (username, password)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">2.2 Automatically Collected Information</h3>
                <p className="text-gray-600 leading-relaxed mb-3">
                  When you use our website, we automatically collect:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  <li>IP address and device information</li>
                  <li>Browser type and operating system</li>
                  <li>Pages viewed and time spent on our website</li>
                  <li>Referring website and search terms</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use the information we collect for various purposes, including:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>Processing and managing your flight bookings</li>
              <li>Communicating with you about your reservations</li>
              <li>Providing customer support and responding to inquiries</li>
              <li>Sending promotional offers and travel deals (with your consent)</li>
              <li>Improving our website and services</li>
              <li>Preventing fraud and ensuring security</li>
              <li>Complying with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Information Sharing and Disclosure</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">4.1 Service Providers</h3>
                <p className="text-gray-600 leading-relaxed">
                  We share your information with airlines, hotels, and other travel service providers to complete your bookings.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">4.2 Business Partners</h3>
                <p className="text-gray-600 leading-relaxed">
                  We may share information with trusted business partners who help us provide services, such as payment processors and customer service providers.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">4.3 Legal Requirements</h3>
                <p className="text-gray-600 leading-relaxed">
                  We may disclose your information if required by law or in response to valid legal requests from public authorities.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Security</h2>
            <p className="text-gray-600 leading-relaxed">
              We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookies and Tracking Technologies</h2>
            <p className="text-gray-600 leading-relaxed">
              We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Your Rights and Choices</h2>
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Depending on your location, you may have the following rights:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Access to your personal information</li>
                <li>Correction of inaccurate or incomplete information</li>
                <li>Deletion of your personal information</li>
                <li>Portability of your data</li>
                <li>Objection to processing of your information</li>
                <li>Withdrawal of consent (where applicable)</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. International Data Transfers</h2>
            <p className="text-gray-600 leading-relaxed">
              Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information during such transfers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Data Retention</h2>
            <p className="text-gray-600 leading-relaxed">
              We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. Travel booking information may be retained for up to 7 years for accounting and legal purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Children's Privacy</h2>
            <p className="text-gray-600 leading-relaxed">
              Our services are not directed to children under 16, and we do not knowingly collect personal information from children under 16. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Changes to This Privacy Policy</h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section id="cancellation">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Cancellation Policy</h2>
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Our cancellation policy varies depending on the type of fare and airline selected:
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Flexible Fares</h3>
                <p className="text-gray-600 leading-relaxed">
                  Can be cancelled up to 24 hours before departure with minimal fees. Refund processing time: 5-10 business days.
                </p>
              </div>
              <div className="bg-red-50 border-l-4 border-red-400 p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Non-Refundable Fares</h3>
                <p className="text-gray-600 leading-relaxed">
                  These tickets cannot be cancelled for a refund. Changes may be possible with fees and fare differences.
                </p>
              </div>
            </div>
          </section>

          <section id="refund">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Refund Policy</h2>
            <div className="space-y-4">
              <p className="text-gray-600 leading-relaxed">
                Refunds are subject to airline policies and fare conditions:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Refundable tickets: Full refund minus service fees (if applicable)</li>
                <li>Non-refundable tickets: Taxes and fees refund only</li>
                <li>Travel insurance claims: Processed according to insurance terms</li>
                <li>Processing time: 7-21 business days depending on payment method</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Contact Us</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="space-y-2 text-gray-600">
                <p>Email: <a href={`mailto:${config.content.contactUs.email}`} className="text-primary hover:underline">{config.content.contactUs.email}</a></p>
                {/* <p>Phone: <a href={`tel:${config.content.contactUs.phone}`} className="text-primary hover:underline">{config.content.contactUs.phone}</a></p>
                <p>Address: {config.content.contactUs.address}</p> */}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}