import React from 'react'
import type { View } from '../types'

interface TermsAndConditionsProps {
  setView: (view: View) => void
}

const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({ setView }) => {
  return (
    <div className="min-h-screen bg-[--background]">
      <div className="relative bg-[--primary-dark] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button onClick={() => setView({ page: 'home' })} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold hover:opacity-90">
            <span className="inline-block rounded bg-white/10 px-2 py-1">←</span>
            Back to Home
          </button>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Terms & Conditions</h1>
          <p className="mt-3 text-base sm:text-lg text-white/80">Please read these terms carefully before using the website.</p>
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border">
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Acceptance of Terms</h2>
          <p className="text-slate-700 mb-4">By accessing or using this website, you agree to be bound by these terms and all applicable laws and regulations.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Use of the Site</h2>
          <ul className="list-disc ml-6 text-slate-700 space-y-2 mb-4">
            <li>Use the site for lawful purposes and in accordance with these terms.</li>
            <li>Do not attempt to disrupt or compromise the site or its data.</li>
            <li>Provide accurate information when submitting forms or applications.</li>
          </ul>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Content and Accuracy</h2>
          <p className="text-slate-700 mb-4">We strive to keep information accurate and updated. However, we do not warrant completeness or error-free content. Verify critical information directly with institutions.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Intellectual Property</h2>
          <p className="text-slate-700 mb-4">All content, trademarks, and logos are owned by us or respective institutions and partners. Do not copy, redistribute, or misuse without permission.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Limitation of Liability</h2>
          <p className="text-slate-700 mb-4">We are not liable for indirect, incidental, or consequential damages arising from use of the site or reliance on its content.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Third-Party Links and Services</h2>
          <p className="text-slate-700 mb-4">The site may reference third-party services. We are not responsible for their policies, practices, or content.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Changes to Terms</h2>
          <p className="text-slate-700 mb-4">We may update these terms periodically. Continued use of the site constitutes acceptance of the updated terms.</p>

          <h2 className="text-xl sm:text-2xl font-bold mb-4">Contact</h2>
          <p className="text-slate-700">For questions regarding these terms, contact support@studycups.com or +91 8081269969.</p>
        </div>
      </div>
    </div>
  )
}

export default TermsAndConditions