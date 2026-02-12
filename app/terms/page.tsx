import { getConfig } from '@/lib/config';

const config = getConfig();

export default function Terms() {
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
              Legal Agreement
            </div> */}
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 leading-tight">
              Terms & Conditions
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
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              By accessing and using the {config.setup.companyName} website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Use License</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Permission is granted to temporarily download one copy of the materials on {config.setup.companyName}'s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
              <li>modify or copy the materials</li>
              <li>use the materials for any commercial purpose or for any public display (commercial or non-commercial)</li>
              <li>attempt to decompile or reverse engineer any software contained on the website</li>
              <li>remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Booking and Payment Terms</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">3.1 Booking Process</h3>
                <p className="text-gray-600 leading-relaxed">
                  All bookings are subject to availability and confirmation by the airline. Prices displayed are subject to change until payment is completed and booking is confirmed.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">3.2 Payment</h3>
                <p className="text-gray-600 leading-relaxed">
                  Payment must be made in full at the time of booking. We accept major credit cards, debit cards, and other payment methods as displayed on our website. All prices are in {config.setup.companyCurrency} unless otherwise stated.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">3.3 Service Fees</h3>
                <p className="text-gray-600 leading-relaxed">
                  Service fees may apply to bookings and will be clearly displayed before payment completion. These fees are non-refundable except where required by law.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Cancellation and Refund Policy</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">4.1 Cancellations</h3>
                <p className="text-gray-600 leading-relaxed">
                  Cancellation policies vary by airline and fare type. Most discounted fares are non-refundable. Please review the specific terms of your ticket before booking.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">4.2 Refunds</h3>
                <p className="text-gray-600 leading-relaxed">
                  Refunds, when applicable, will be processed according to the airline's policies and may take 7-14 business days to appear on your original payment method.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. User Responsibilities</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">5.1 Accurate Information</h3>
                <p className="text-gray-600 leading-relaxed">
                  You are responsible for providing accurate and complete information when making bookings. Any errors in passenger names, dates, or other details may result in additional fees or inability to travel.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">5.2 Travel Documents</h3>
                <p className="text-gray-600 leading-relaxed">
                  You are responsible for ensuring you have valid travel documents (passport, visa, etc.) required for your journey. We are not liable for denied boarding due to invalid documentation.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Limitation of Liability</h2>
            <p className="text-gray-600 leading-relaxed">
              {config.setup.companyName} acts as an intermediary between you and the airline. Our liability is limited to the service fees paid to us. We are not responsible for flight delays, cancellations, or other issues that are within the airline's control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Privacy</h2>
            <p className="text-gray-600 leading-relaxed">
              Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the website, to understand our practices.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Changes to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting on this website. Your continued use of the service constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Governing Law</h2>
            <p className="text-gray-600 leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction where {config.setup.companyName} operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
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