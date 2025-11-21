import React, { useRef, useState } from 'react'
import type { View } from '../types'

interface RegistrationPageProps {
  setView: (view: View) => void
}

const RegistrationPage: React.FC<RegistrationPageProps> = ({ setView }) => {
  const [form, setForm] = useState({
    studentName: '',
    gender: 'Male',
    mobile: '',
    whatsapp: '',
    parentMobile: '',
    email: '',
    city: '',
    course: '' as string,
    eventCity: '' as string,
    referral1Name: '',
    referral1Mobile: '',
    referral2Name: '',
    referral2Mobile: '',
    source: ''
  })
  const [passId, setPassId] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const randomCode = () => {
    const n = Math.floor(100000 + Math.random() * 900000)
    return `SC-${n}`
  }

  const drawPass = (code: string) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const w = 900
    const h = 1400
    canvas.width = w
    canvas.height = h
    const themeBg = '#F4E3B2'
    const themeBorder = '#1A1A1A'
    const primaryDark = '#263A4D'
    const primaryGreen = '#28B463'
    const accentOrange = '#FFA500'

    ctx.fillStyle = themeBg
    ctx.fillRect(0, 0, w, h)
    ctx.strokeStyle = themeBorder
    ctx.lineWidth = 8
    ctx.strokeRect(24, 24, w - 48, h - 48)

    ctx.fillStyle = '#000000'
    ctx.font = 'bold 72px Poppins, sans-serif'
    ctx.fillText('ADMIT CARD', 40, 120)

    ctx.fillStyle = primaryDark
    ctx.font = 'bold 40px Poppins, sans-serif'
    ctx.fillText('StudyCups Education', 40, 180)

    ctx.fillStyle = '#000000'
    ctx.font = 'bold 32px Poppins, sans-serif'
    ctx.fillText('MBA/PGDM IN INDIA & ABROAD', 40, 240)
    ctx.fillText('EDUCATION EXPO.', 40, 285)

    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(40, 320, w - 80, 90)
    ctx.strokeStyle = themeBorder
    ctx.lineWidth = 3
    ctx.strokeRect(40, 320, w - 80, 90)
    ctx.fillStyle = '#000000'
    ctx.font = 'bold 30px Poppins, sans-serif'
    ctx.fillText(`Name: ${form.studentName || '-'}`, 60, 380)

    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(40, 430, w - 80, 90)
    ctx.strokeStyle = themeBorder
    ctx.strokeRect(40, 430, w - 80, 90)
    ctx.fillStyle = '#000000'
    ctx.font = 'bold 30px Poppins, sans-serif'
    ctx.fillText(`Reg No: ${code}`, 60, 490)

    ctx.fillStyle = '#000000'
    ctx.fillRect(40, 540, w - 80, 52)
    ctx.fillStyle = '#FFFFFF'
    ctx.font = 'bold 26px Poppins, sans-serif'
    ctx.fillText('PLEASE COLLECT YOUR COMPLIMENTARY LUNCH COUPON', 60, 575)

    const details = form.eventCity === 'Lucknow'
      ? {
          dateText: 'FRIDAY, 26TH DEC 2025',
          venueLine1: 'HOTEL GEMINI CONTINENTAL',
          venueLine2: 'HAZRATGANJ, LUCKNOW',
          city: 'Lucknow'
        }
      : {
          dateText: 'THURSDAY, 25TH DEC 2025',
          venueLine1: 'HOTEL THE LANDMARK',
          venueLine2: 'KANPUR',
          city: 'Kanpur'
        }

    ctx.fillStyle = '#000000'
    ctx.font = 'bold 28px Poppins, sans-serif'
    ctx.fillText('VENUE:', 40, 660)
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(130, 620, w - 170, 120)
    ctx.strokeStyle = themeBorder
    ctx.strokeRect(130, 620, w - 170, 120)
    ctx.fillStyle = '#000000'
    ctx.font = 'bold 28px Poppins, sans-serif'
    ctx.fillText(`${details.dateText}`, 150, 660)
    ctx.font = 'bold 26px Poppins, sans-serif'
    ctx.fillText(`${details.venueLine1}`, 150, 700)
    ctx.fillText(`${details.venueLine2}`, 150, 740)

    ctx.fillStyle = '#000000'
    ctx.font = 'bold 24px Poppins, sans-serif'
    ctx.fillText('Call Us: 92360-31588', 40, 820)

    ctx.fillStyle = '#000000'
    ctx.font = 'bold 36px Poppins, sans-serif'
    ctx.fillText('Opportunity to Meet Colleges Across', 40, 900)
    ctx.fillStyle = '#D32F2F'
    ctx.font = '900 56px Poppins, sans-serif'
    ctx.fillText('INDIA & ABROAD', 40, 970)

    ctx.fillStyle = '#000000'
    ctx.font = 'bold 30px Poppins, sans-serif'
    ctx.fillText('Not sure which college to choose after', 40, 1030)
    ctx.fillStyle = '#000000'
    ctx.font = '900 42px Poppins, sans-serif'
    ctx.fillText('CAT/CMAT/MAT/ATMA', 40, 1080)
    ctx.font = 'bold 30px Poppins, sans-serif'
    ctx.fillText('And others', 40, 1120)

    ctx.fillStyle = primaryGreen
    ctx.fillRect(40, 1165, 360, 60)
    ctx.fillStyle = '#FFFFFF'
    ctx.font = 'bold 26px Poppins, sans-serif'
    ctx.fillText('Meet Education Experts', 60, 1205)

    ctx.fillStyle = '#000000'
    ctx.font = '22px Poppins, sans-serif'
    const bulletStart = 1260
    const bullets = [
      'Career Counselling/Profiling',
      'Scholarship Options',
      'Fee Structure',
      'Placement',
      'Assistance in Form Filling, SOP, GD/PI & Registration',
      'End to End Admission Support',
      'Assistance For Education Loan'
    ]
    bullets.forEach((b, i) => {
      ctx.beginPath()
      ctx.arc(50, bulletStart + i * 40, 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillText(b, 70, bulletStart + i * 40 + 6)
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.studentName || !form.eventCity) return
    const code = randomCode()
    setPassId(code)
    setSubmitted(true)
    drawPass(code)
  }

  const handleDownload = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = `${form.studentName || 'pass'}-${passId}.png`
    a.click()
  }

  return (
    <div className="min-h-screen bg-[--background]">
      <div className="relative bg-[--primary-dark] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button onClick={() => setView({ page: 'home' })} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold hover:opacity-90">
            <span className="inline-block rounded bg-white/10 px-2 py-1">←</span>
            Back to Home
          </button>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Students Registration</h1>
          <p className="mt-3 text-base sm:text-lg text-white/80">Fill the form to receive your event pass with download option.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Student Name</label>
                  <input name="studentName" value={form.studentName} onChange={handleChange} className="w-full px-4 py-3 rounded-lg bg-white text-slate-800 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[--primary-medium]" placeholder="Enter full name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Gender</label>
                  <select name="gender" value={form.gender} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Mobile Number</label>
                  <input name="mobile" value={form.mobile} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Enter phone number" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">WhatsApp Number</label>
                  <input name="whatsapp" value={form.whatsapp} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Enter WhatsApp number" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Parent's Mobile</label>
                  <input name="parentMobile" value={form.parentMobile} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Enter parent's mobile" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Enter email address" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">City</label>
                <input name="city" value={form.city} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Enter city" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Course</label>
                <select name="course" value={form.course} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border">
                  <option value="">Select...</option>
                  <option>BBA</option>
                  <option>BCA</option>
                  <option>B.Tech</option>
                  <option>Law</option>
                  <option>MBA</option>
                  <option>PGDM</option>
                  <option>MBBS</option>
                  <option>Fashion Designing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Interested to Attend our Event in</label>
                <select name="eventCity" value={form.eventCity} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border">
                  <option value="">Select a city...</option>
                  <option value="Lucknow">Lucknow</option>
                  <option value="Kanpur">Kanpur</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">First Referral Name</label>
                  <input name="referral1Name" value={form.referral1Name} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Friend's name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Mobile</label>
                  <input name="referral1Mobile" value={form.referral1Mobile} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Friend's mobile" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Second Referral Name</label>
                  <input name="referral2Name" value={form.referral2Name} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Friend's name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Mobile</label>
                  <input name="referral2Mobile" value={form.referral2Mobile} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border" placeholder="Friend's mobile" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">How you came to know about the event?</label>
                <select name="source" value={form.source} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border">
                  <option value="">Select...</option>
                  <option>Saniya</option>
                  <option>shweta</option>
                  <option>Ravi</option>
                  <option>Priya</option>
                  <option>kaushiki</option>
                  <option>pallavi</option>
                  <option>Ayushi</option>
                </select>
              </div>

              <div className="pt-2">
                <button type="submit" className="w-full inline-flex items-center justify-center rounded-md bg-[--primary-medium] px-4 py-3 text-white font-semibold">Submit</button>
              </div>
            </form>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border">
            {!submitted && (
              <div className="text-center text-slate-600">
                <p className="mb-2 font-semibold">Your pass will appear here after submission.</p>
                <p>Fill the form and click Submit.</p>
              </div>
            )}
            <div className={`${submitted ? '' : 'opacity-20 pointer-events-none'} space-y-4`}>
              <canvas ref={canvasRef} className="w-full rounded-xl border" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-700">Pass ID: {passId || '-'}</p>
                  <p className="text-sm text-slate-700">Name: {form.studentName || '-'}</p>
                  <p className="text-sm text-slate-700">City: {form.eventCity || '-'}</p>
                </div>
                <button onClick={handleDownload} className="inline-flex items-center justify-center rounded-md bg-[--accent-green] px-4 py-2 text-white font-semibold">Download Pass</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegistrationPage