import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import SocialIcon from '../components/SocialIcon.jsx'
import { profile } from '../data/profile.js'

const formSubmitEndpoint = 'https://formsubmit.co/ajax/2ef7d96d5a278799c90fe5887c52483f'

function Contact() {
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const slowRequestTimer = window.setTimeout(() => {
      setStatus({ type: 'sending', message: 'Still waiting for delivery confirmation...' })
    }, 15000)

    setStatus({ type: 'sending', message: 'Sending your message...' })

    try {
      const response = await fetch(formSubmitEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Contact form request failed with status ${response.status}`)
      }

      form.reset()
      setStatus({ type: 'success', message: 'Thanks! Your message has been sent.' })
    } catch (error) {
      console.error('Unable to send contact form:', error)
      setStatus({
        type: 'error',
        message: 'We could not confirm delivery. Check your inbox before trying again, or email directly.',
      })
    } finally {
      window.clearTimeout(slowRequestTimer)
    }
  }

  return (
    <section className="content-section contact-section section-anchor" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-intro reveal">
          <p className="eyebrow"><span className="section-index">06</span> Start a conversation</p>
          <h2 id="contact-title">Have a good problem?<br /><span>Let&apos;s talk.</span></h2>
          <p>
            I&apos;m open to discussing Python Backend and Full Stack Developer opportunities,
            interesting projects, and opportunities to build meaningful software.
          </p>
        </div>
        <div className="contact-grid">
          <div className="contact-details reveal">
            <p className="eyebrow">Contact details</p>
            <a className="contact-detail" href={`mailto:${profile.email}`}>
              <span className="contact-icon"><Mail size={18} /></span>
              <span><small>Email</small><strong>{profile.email}</strong></span>
              <ArrowUpRight size={16} className="contact-arrow" />
            </a>
            <a className="contact-detail" href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              <span className="contact-icon"><SocialIcon type="linkedin" /></span>
              <span><small>LinkedIn</small><strong>Shweetha&apos;s profile</strong></span>
              <ArrowUpRight size={16} className="contact-arrow" />
            </a>
            <a className="contact-detail" href={profile.githubUrl} target="_blank" rel="noreferrer">
              <span className="contact-icon"><SocialIcon type="github" /></span>
              <span><small>GitHub</small><strong>Shwetha-B-Tech</strong></span>
              <ArrowUpRight size={16} className="contact-arrow" />
            </a>
            <div className="contact-detail">
              <span className="contact-icon"><MapPin size={18} /></span>
              <span><small>Location</small><strong>{profile.location}</strong></span>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-heading">
              <h3>Send a note</h3>
              <p>Your message will be sent directly to my inbox.</p>
            </div>
            <div className="form-row">
              <label>
                <span>Name</span>
                <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label>
              <span>Subject</span>
              <input name="_subject" type="text" placeholder="What would you like to discuss?" required />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="4" placeholder="A little context goes a long way..." required />
            </label>
            <button className="button button-primary form-submit" type="submit" disabled={status.type === 'sending'}>
              {status.type === 'sending' ? 'Sending...' : 'Send message'} <ArrowUpRight size={17} />
            </button>
            <p className={`form-status form-status-${status.type}`} role="status" aria-live="polite">
              {status.message}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
