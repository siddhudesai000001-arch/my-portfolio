// src/components/ContactEmailJS.jsx
import React, { useState } from 'react'
import emailjs from '@emailjs/browser'

export default function ContactEmailJS() {
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  // YOUR EmailJS values (filled from what you gave me)
  const SERVICE_ID = 'service_pd7167p'
  const TEMPLATE_ID = 'template_2ilpglb'
  const USER_ID = 'ZJSDoh6taQ7EUNElx'

  // resume path (uploaded file in your session)
  const resumeUrl = '/mnt/data/Siddharth Ramesh  desai.pdf'

  async function sendMessage(e) {
    e.preventDefault()
    setStatus('sending')

    const form = e.target
    const from_name = form.name.value.trim()
    const from_email = form.email.value.trim()
    const message = form.message.value.trim()

    if (!from_name || !from_email || !message) {
      alert('Please fill all fields')
      setStatus(null)
      return
    }

    const templateParams = {
      from_name,
      from_email,
      message,
      resume_url: resumeUrl
    }

    try {
      const res = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, USER_ID)
      console.log('EmailJS result', res)
      setStatus('success')
      form.reset()
      setTimeout(() => setStatus(null), 3500)
    } catch (err) {
      console.error('EmailJS send error', err)
      setStatus('error')
      setTimeout(() => setStatus(null), 3500)
    }
  }

  return (
    <div className="max-w-xl">
      <form onSubmit={sendMessage} className="mt-4 grid gap-4">
        <input
          name="name"
          placeholder="Your name"
          required
          className="p-3 rounded-md ring-1"
        />
        <input
          name="email"
          type="email"
          placeholder="Your email"
          required
          className="p-3 rounded-md ring-1"
        />
        <textarea
          name="message"
          rows={5}
          placeholder="Your message"
          required
          className="p-3 rounded-md ring-1"
        />
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-5 py-2 rounded-full bg-indigo-600 text-white hover:opacity-95 disabled:opacity-50"
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending...' : 'Send'}
          </button>

          {status === 'success' && <div className="text-green-500 text-sm">Message sent — thanks!</div>}
          {status === 'error' && <div className="text-red-500 text-sm">Send failed — try again.</div>}
        </div>

        <div className="text-xs opacity-60 mt-2">
          Tip: Email will be delivered to the email you connected in EmailJS (make sure the EmailJS service is connected to <strong>siddhudesai000001@gmail.com</strong>).
        </div>
      </form>
    </div>
  )
}
