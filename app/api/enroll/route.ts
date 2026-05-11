import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()

    const fullName = formData.get('fullName') as string
    const email = formData.get('email') as string
    const phone = formData.get('phone') as string
    const city = formData.get('city') as string
    const experience = formData.get('experience') as string
    const plan = formData.get('plan') as string
    const price = formData.get('price') as string
    const screenshotFile = formData.get('screenshot') as File | null

    if (!fullName || !email || !phone || !screenshotFile) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Convert screenshot to buffer
    const screenshotBuffer = Buffer.from(await screenshotFile.arrayBuffer())
    const screenshotMime = screenshotFile.type
    const screenshotName = screenshotFile.name

    // Create transporter using env variables
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const enrollmentDate = new Date().toLocaleDateString('en-IN', {
      day: '2-digit', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })

    // Email to Shubham (admin)
    const adminMailOptions = {
      from: `"ShubInvests Platform" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL || 'shuubham121@gmail.com',
      subject: `🎯 New Enrollment: ${plan} — ${fullName}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"></head>
        <body style="font-family:'DM Sans',Arial,sans-serif;background:#f7f4ef;margin:0;padding:0;">
          <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 8px 40px rgba(13,17,23,0.1);">
            <div style="background:#0d1117;padding:2rem;text-align:center;">
              <div style="font-family:Georgia,serif;font-size:1.5rem;font-weight:700;color:#fff;">ShubInvests</div>
              <div style="color:rgba(255,255,255,0.5);font-size:0.8rem;margin-top:0.25rem;">New Enrollment Notification</div>
            </div>
            <div style="padding:2rem;">
              <div style="background:#fdf4e3;border-left:3px solid #c8932a;border-radius:0 8px 8px 0;padding:1rem 1.25rem;margin-bottom:1.5rem;">
                <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#c8932a;margin-bottom:0.3rem;">Plan Selected</div>
                <div style="font-size:1.3rem;font-weight:700;color:#0d1117;">${plan}</div>
                <div style="color:#556677;font-size:0.9rem;margin-top:0.2rem;">₹${parseInt(price).toLocaleString('en-IN')} payment pending verification</div>
              </div>
              <table style="width:100%;border-collapse:collapse;">
                <tr><td style="padding:0.65rem 0;border-bottom:1px solid rgba(13,17,23,0.08);font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#556677;width:35%;">Full Name</td><td style="padding:0.65rem 0;border-bottom:1px solid rgba(13,17,23,0.08);font-size:0.88rem;color:#0d1117;font-weight:500;">${fullName}</td></tr>
                <tr><td style="padding:0.65rem 0;border-bottom:1px solid rgba(13,17,23,0.08);font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#556677;">Email</td><td style="padding:0.65rem 0;border-bottom:1px solid rgba(13,17,23,0.08);font-size:0.88rem;color:#0d1117;">${email}</td></tr>
                <tr><td style="padding:0.65rem 0;border-bottom:1px solid rgba(13,17,23,0.08);font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#556677;">Phone</td><td style="padding:0.65rem 0;border-bottom:1px solid rgba(13,17,23,0.08);font-size:0.88rem;color:#0d1117;">${phone}</td></tr>
                <tr><td style="padding:0.65rem 0;border-bottom:1px solid rgba(13,17,23,0.08);font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#556677;">City</td><td style="padding:0.65rem 0;border-bottom:1px solid rgba(13,17,23,0.08);font-size:0.88rem;color:#0d1117;">${city || '—'}</td></tr>
                <tr><td style="padding:0.65rem 0;font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#556677;">Experience</td><td style="padding:0.65rem 0;font-size:0.88rem;color:#0d1117;">${experience || '—'}</td></tr>
              </table>
              <div style="margin-top:1.5rem;padding:1rem;background:#f7f4ef;border-radius:8px;font-size:0.8rem;color:#556677;">
                <strong style="color:#0d1117;">Submitted:</strong> ${enrollmentDate}
              </div>
              <p style="font-size:0.82rem;color:#556677;margin-top:1.5rem;line-height:1.6;">The payment screenshot is attached to this email. Please verify and activate the enrollment.</p>
            </div>
            <div style="background:#0d1117;padding:1rem;text-align:center;font-size:0.72rem;color:rgba(255,255,255,0.3);">
              ShubInvests · SEBI Reg. No. INH000016913 · shuubham121@gmail.com
            </div>
          </div>
        </body>
        </html>
      `,
      attachments: [
        {
          filename: screenshotName,
          content: screenshotBuffer,
          contentType: screenshotMime,
        },
      ],
    }

    // Confirmation email to user
    const userMailOptions = {
      from: `"ShubInvests" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Enrollment Confirmation — ${plan} | ShubInvests`,
      html: `
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"></head>
        <body style="font-family:'DM Sans',Arial,sans-serif;background:#f7f4ef;margin:0;padding:0;">
          <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 8px 40px rgba(13,17,23,0.1);">
            <div style="background:#0d1117;padding:2rem;text-align:center;position:relative;">
              <div style="font-family:Georgia,serif;font-size:1.5rem;font-weight:700;color:#fff;">ShubInvests</div>
              <div style="color:rgba(255,255,255,0.5);font-size:0.8rem;margin-top:0.25rem;">SEBI Registered Research Analyst · INH000016913</div>
            </div>
            <div style="padding:2rem;">
              <h2 style="font-family:Georgia,serif;font-size:1.5rem;font-weight:700;color:#0d1117;margin-bottom:0.5rem;">Hello, ${fullName}!</h2>
              <p style="font-size:0.95rem;color:#556677;line-height:1.7;margin-bottom:1.5rem;">
                Thank you for enrolling in <strong style="color:#0d1117;">${plan}</strong>. We've received your enrollment request and payment screenshot.
              </p>
              <div style="background:#fdf4e3;border:1px solid rgba(200,147,42,0.25);border-radius:12px;padding:1.5rem;margin-bottom:1.5rem;">
                <div style="font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#c8932a;margin-bottom:0.75rem;">Enrollment Summary</div>
                <div style="display:flex;justify-content:space-between;padding:0.5rem 0;border-bottom:1px solid rgba(200,147,42,0.15);font-size:0.88rem;"><span style="color:#556677;">Plan</span><strong style="color:#0d1117;">${plan}</strong></div>
                <div style="display:flex;justify-content:space-between;padding:0.5rem 0;border-bottom:1px solid rgba(200,147,42,0.15);font-size:0.88rem;"><span style="color:#556677;">Amount</span><strong style="color:#0d1117;">₹${parseInt(price).toLocaleString('en-IN')}</strong></div>
                <div style="display:flex;justify-content:space-between;padding:0.5rem 0;font-size:0.88rem;"><span style="color:#556677;">Status</span><span style="background:rgba(200,147,42,0.15);color:#c8932a;font-size:0.72rem;font-weight:700;padding:2px 10px;border-radius:100px;">Pending Verification</span></div>
              </div>
              <div style="background:#f7f4ef;border-radius:8px;padding:1.25rem;margin-bottom:1.5rem;font-size:0.85rem;color:#556677;line-height:1.65;">
                <strong style="color:#0d1117;display:block;margin-bottom:0.4rem;">What happens next?</strong>
                Our team will verify your payment within <strong style="color:#0d1117;">24 hours</strong> and activate your account. You'll receive another email with your access details.<br><br>
                For any queries, reach us at: <a href="mailto:shuubham121@gmail.com" style="color:#c8932a;font-weight:500;">shuubham121@gmail.com</a> or <a href="tel:+918422990105" style="color:#c8932a;font-weight:500;">+91 8422990105</a>
              </div>
              <div style="background:#0d1117;border-radius:8px;padding:1rem 1.25rem;font-family:'Courier New',monospace;font-size:0.85rem;color:rgba(255,255,255,0.7);line-height:1.6;">
                <em style="color:rgba(255,255,255,0.4);font-size:0.7rem;font-style:normal;letter-spacing:0.08em;text-transform:uppercase;">Core Principle</em><br>
                <em>"Clarity over noise. This platform is built for individuals who are serious about understanding the market."</em>
              </div>
            </div>
            <div style="background:#0d1117;padding:1.25rem;text-align:center;font-size:0.72rem;color:rgba(255,255,255,0.3);">
              <div>ShubInvests · SEBI Reg. No. INH000016913</div>
              <div style="margin-top:0.25rem;">B/306, Maruti Prakruti Dham, Badlapur West, Thane, MH – 421503</div>
            </div>
          </div>
        </body>
        </html>
      `,
    }

    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ])

    return NextResponse.json({ success: true, message: 'Enrollment submitted successfully' })
  } catch (error: any) {
    console.error('Enrollment error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
