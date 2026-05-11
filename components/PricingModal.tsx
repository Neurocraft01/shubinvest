'use client'

import { useState, useRef } from 'react'
import { X, Upload, CheckCircle, Loader2, IndianRupee, ChevronDown } from 'lucide-react'

interface PricingModalProps {
  onClose: () => void
  plan: {
    name: string
    price: number
    period: string
  }
}

type Step = 'form' | 'payment' | 'upload' | 'success'

export default function PricingModal({ onClose, plan }: PricingModalProps) {
  const [step, setStep] = useState<Step>('form')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    experience: '',
    howHeard: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!formData.fullName || !formData.email || !formData.phone) {
      setError('Please fill in all required fields.')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setStep('payment')
  }

  const handleFileSelect = (file: File) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
    if (!allowed.includes(file.type)) {
      setError('Please upload a JPG, PNG, WEBP, or PDF file.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB.')
      return
    }
    setError('')
    setUploadedFile(file)
  }

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!uploadedFile) {
      setError('Please upload your payment screenshot.')
      return
    }
    setLoading(true)
    setError('')

    const fd = new FormData()
    fd.append('screenshot', uploadedFile)
    fd.append('fullName', formData.fullName)
    fd.append('email', formData.email)
    fd.append('phone', formData.phone)
    fd.append('city', formData.city)
    fd.append('experience', formData.experience)
    fd.append('plan', plan.name)
    fd.append('price', String(plan.price))

    try {
      const res = await fetch('/api/enroll', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setStep('success')
    } catch (err: any) {
      setError(err.message || 'Failed to submit. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title">

        {/* STEP 1: FORM */}
        {step === 'form' && (
          <>
            <div className="modal-header">
              <div>
                <div id="modal-title" className="modal-title">Enroll in {plan.name}</div>
                <div className="modal-sub">Fill in your details to get started</div>
              </div>
              <button className="modal-close" onClick={onClose} aria-label="Close modal"><X size={20} /></button>
            </div>
            <div className="modal-body">
              {error && <p className="form-error" style={{ marginBottom: '1rem', padding: '0.7rem', background: '#fff5f5', border: '1px solid rgba(183,51,51,0.2)', borderRadius: '4px' }}>{error}</p>}
              <form onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="fullName">Full Name *</label>
                    <input id="fullName" name="fullName" className="form-input" placeholder="Shubham Sharma" value={formData.fullName} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" className="form-input" placeholder="you@email.com" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number *</label>
                    <input id="phone" name="phone" className="form-input" placeholder="+91 98765 43210" value={formData.phone} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="city">City</label>
                    <input id="city" name="city" className="form-input" placeholder="Mumbai" value={formData.city} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="experience">Investment Experience</label>
                  <div style={{ position: 'relative' }}>
                    <select id="experience" name="experience" className="form-select" value={formData.experience} onChange={handleChange}>
                      <option value="">Select your experience level</option>
                      <option value="beginner">Beginner (0–1 year)</option>
                      <option value="intermediate">Intermediate (1–3 years)</option>
                      <option value="experienced">Experienced (3+ years)</option>
                    </select>
                    <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--ink-muted)' }} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="howHeard">How did you hear about us?</label>
                  <div style={{ position: 'relative' }}>
                    <select id="howHeard" name="howHeard" className="form-select" value={formData.howHeard} onChange={handleChange}>
                      <option value="">Select an option</option>
                      <option value="social">Social Media</option>
                      <option value="friend">Friend / Referral</option>
                      <option value="search">Google / Search</option>
                      <option value="other">Other</option>
                    </select>
                    <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--ink-muted)' }} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Any message? (Optional)</label>
                  <textarea id="message" name="message" className="form-textarea" placeholder="Your investment goals, questions, etc." value={formData.message} onChange={handleChange} rows={3} />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                  {loading ? <><span className="spinner"></span> Processing...</> : <>Continue to Payment <IndianRupee size={16} /></>}
                </button>
              </form>
            </div>
          </>
        )}

        {/* STEP 2: PAYMENT QR */}
        {step === 'payment' && (
          <>
            <div className="modal-header">
              <div>
                <div id="modal-title" className="modal-title">Complete Payment</div>
                <div className="modal-sub">Scan the QR code to pay via UPI</div>
              </div>
              <button className="modal-close" onClick={onClose} aria-label="Close modal"><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="qr-box">
                {/* UPI QR Code placeholder - replace src with actual QR */}
                <div style={{ width: 180, height: 180, margin: '0 auto', background: 'var(--ink)', borderRadius: 8, border: '3px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
                  <IndianRupee size={36} color="var(--gold)" />
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.7rem', fontFamily: 'DM Mono, monospace', letterSpacing: '0.05em' }}>UPI QR CODE</span>
                </div>
                <div className="qr-amount">₹{plan.price.toLocaleString('en-IN')}</div>
                <div className="qr-note">Pay to: <strong style={{ color: 'var(--ink)' }}>shuubham121@oksbi</strong></div>
                <div className="qr-note" style={{ marginTop: 4 }}>Add "{formData.fullName}" as payment note</div>
              </div>
              <div style={{ background: 'rgba(200,147,42,0.08)', border: '1px solid var(--border-gold)', borderRadius: 8, padding: '0.85rem 1rem', marginBottom: '1.25rem', fontSize: '0.82rem', color: 'var(--ink-muted)', lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--ink)' }}>Instructions:</strong><br />
                1. Scan the QR or pay to the UPI ID above<br />
                2. Add your name as payment reference<br />
                3. Take a screenshot of the payment confirmation<br />
                4. Click "Payment Done" below to upload it
              </div>
              <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => { setError(''); setStep('upload') }}>
                Payment Done — Upload Screenshot
              </button>
            </div>
          </>
        )}

        {/* STEP 3: UPLOAD SCREENSHOT */}
        {step === 'upload' && (
          <>
            <div className="modal-header">
              <div>
                <div id="modal-title" className="modal-title">Upload Payment Proof</div>
                <div className="modal-sub">Upload your payment screenshot to confirm enrollment</div>
              </div>
              <button className="modal-close" onClick={onClose} aria-label="Close modal"><X size={20} /></button>
            </div>
            <div className="modal-body">
              {error && <p className="form-error" style={{ marginBottom: '1rem', padding: '0.7rem', background: '#fff5f5', border: '1px solid rgba(183,51,51,0.2)', borderRadius: '4px' }}>{error}</p>}
              <form onSubmit={handleUploadSubmit}>
                <div
                  className={`file-upload-area ${uploadedFile ? 'has-file' : ''}`}
                  style={{ marginBottom: '1.5rem' }}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handleFileSelect(f) }}
                  onClick={() => fileRef.current?.click()}
                  style={{ marginBottom: '1.5rem', borderColor: dragOver ? 'var(--gold)' : undefined, background: dragOver ? 'var(--gold-pale)' : undefined }}
                >
                  <input ref={fileRef} type="file" accept="image/*,application/pdf" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileSelect(f) }} />
                  {uploadedFile ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                      <CheckCircle size={32} color="#1a6b3c" />
                      <div style={{ fontWeight: 600, color: '#1a6b3c', fontSize: '0.9rem' }}>{uploadedFile.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{(uploadedFile.size / 1024).toFixed(0)} KB · Click to change</div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                      <Upload size={32} color="var(--ink-muted)" />
                      <div style={{ fontWeight: 600, color: 'var(--ink)', fontSize: '0.9rem' }}>Drag & drop or click to upload</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>JPG, PNG, WEBP or PDF · Max 5MB</div>
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button type="button" className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep('payment')}>Back</button>
                  <button type="submit" className="btn-primary" style={{ flex: 2, justifyContent: 'center' }} disabled={loading}>
                    {loading ? <><span className="spinner"></span> Submitting...</> : <>Submit Enrollment</>}
                  </button>
                </div>
              </form>
            </div>
          </>
        )}

        {/* STEP 4: SUCCESS */}
        {step === 'success' && (
          <>
            <div className="modal-header">
              <div>
                <div id="modal-title" className="modal-title">Enrollment Submitted!</div>
              </div>
              <button className="modal-close" onClick={onClose} aria-label="Close modal"><X size={20} /></button>
            </div>
            <div className="modal-body">
              <div className="success-box">
                <div className="success-icon">
                  <CheckCircle size={36} />
                </div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--ink)' }}>
                  Welcome, {formData.fullName}!
                </h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  Your enrollment for <strong style={{ color: 'var(--ink)' }}>{plan.name}</strong> has been submitted successfully. A confirmation email has been sent to <strong style={{ color: 'var(--ink)' }}>{formData.email}</strong>. We'll verify your payment and get back to you within 24 hours.
                </p>
                <div style={{ background: 'var(--gold-pale)', border: '1px solid var(--border-gold)', borderRadius: 8, padding: '1rem', fontSize: '0.82rem', color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                  <strong style={{ color: 'var(--gold)', display: 'block', marginBottom: '0.3rem' }}>Next Steps</strong>
                  You'll receive access details via email once payment is verified. For queries, contact: <a href="mailto:shuubham121@gmail.com" style={{ color: 'var(--gold)', fontWeight: 500 }}>shuubham121@gmail.com</a>
                </div>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={onClose}>Close</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
