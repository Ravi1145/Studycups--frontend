import React from 'react'
import type { View } from '../types'

interface PrivacyPolicyProps {
  setView: (view: View) => void
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ setView }) => {
  return (
    <div className="min-h-screen bg-[--background]">
      <div className="relative bg-[--primary-dark] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button onClick={() => setView({ page: 'home' })} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold hover:opacity-90">
            <span className="inline-block rounded bg-white/10 px-2 py-1">←</span>
            Back to Home
          </button>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Privacy Policy</h1>
          <p className="mt-3 text-base sm:text-lg text-white/80">Your privacy matters. This policy explains what we collect and how we use it.</p>
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Information We Collect</h2>
          <p className="text-slate-700 mb-4">We may collect personal information such as name, email, phone number, and preferences when you interact with forms or features on the website.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">How We Use Information</h2>
          <ul className="list-disc ml-6 text-slate-700 space-y-2 mb-4">
            <li>Provide and improve site features and services.</li>
            <li>Respond to inquiries and deliver counseling or application support.</li>
            <li>Personalize content such as college recommendations.</li>
            <li>Communicate updates, newsletters, and relevant notices.</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Cookies and Tracking</h2>
          <p className="text-slate-700 mb-4">We use cookies and similar technologies to enhance user experience, analyze site usage, and remember preferences. You can control cookies through your browser settings.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Data Sharing</h2>
          <p className="text-slate-700 mb-4">We do not sell your data. We may share information with service providers who help operate the site and with institutions if you request counseling or application assistance, subject to appropriate safeguards.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Security</h2>
          <p className="text-slate-700 mb-4">We use reasonable technical and organizational measures to protect personal data. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Your Rights</h2>
          <ul className="list-disc ml-6 text-slate-700 space-y-2 mb-4">
            <li>Access, update, or delete your information.</li>
            <li>Opt out of non-essential communications.</li>
            <li>Withdraw consent where processing is based on consent.</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Third-Party Services</h2>
          <p className="text-slate-700 mb-4">We may integrate third-party services for analytics or AI-powered features. Their use is subject to their respective privacy policies.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Changes</h2>
          <p className="text-slate-700 mb-4">We may update this policy to reflect improvements or legal requirements. The latest version is always available on this page.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Contact</h2>
          <p className="text-slate-700">For privacy questions, contact us at support@studycups.com or +91 8081269969.</p>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy