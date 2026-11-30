import { useState } from 'react'
import { business, whatsappUrl } from '../data/business'

function EnquiryResult({ href, children }) {
  if (!href) return null
  return (
    <div className="form-result" role="status">
      <p>Your message is ready. It has not been sent yet.</p>
      <a className="button button-dark" href={href} target="_blank" rel="noreferrer">{children} ↗</a>
    </div>
  )
}

export function ContactForm() {
  const [messageUrl, setMessageUrl] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const message = [
      'Hello Valentine Mobile, I have an enquiry.',
      `Name: ${values.get('name')}`,
      `Phone: ${values.get('phone')}`,
      `Email: ${values.get('email') || 'Not provided'}`,
      `Topic: ${values.get('topic')}`,
      `Message: ${values.get('message')}`,
    ].join('\n')
    setMessageUrl(whatsappUrl(message))
  }

  return (
    <form className="form-card form-stack" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">Send a message</span>
        <h2>How can we help?</h2>
        <p>Fill in your details to prepare an enquiry for our team.</p>
      </div>
      <div className="form-grid">
        <label className="form-field">Your name<input name="name" autoComplete="name" required /></label>
        <label className="form-field">Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
        <label className="form-field">Email address <span className="field-optional">(optional)</span><input name="email" type="email" autoComplete="email" /></label>
        <label className="form-field">Topic
          <select name="topic" defaultValue="Product enquiry">
            <option>Product enquiry</option>
            <option>Trade-in or device swap</option>
            <option>Repair</option>
            <option>Payment options</option>
            <option>Store visit</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label className="form-field">Message<textarea name="message" rows="4" required /></label>
      <button className="button button-dark form-submit" type="submit">Prepare enquiry <span aria-hidden="true">→</span></button>
      <EnquiryResult href={messageUrl}>Continue in WhatsApp</EnquiryResult>
    </form>
  )
}

const brands = ['Apple', 'Samsung', 'Redmi / Xiaomi', 'Laptop', 'Other']
const conditions = ['Good', 'Fair', 'Needs repair', 'Not sure']

export function TradeInForm() {
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedCondition, setSelectedCondition] = useState('')
  const [messageUrl, setMessageUrl] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const message = [
      'Hello Valentine Mobile, I would like to ask about a device trade-in.',
      `Name: ${values.get('name')}`,
      `Phone: ${values.get('phone')}`,
      `Device brand: ${selectedBrand}`,
      `Device model: ${values.get('model')}`,
      `Storage: ${values.get('storage') || 'Not sure'}`,
      `Condition: ${selectedCondition}`,
      `Upgrade interest: ${values.get('upgrade') || 'Not specified'}`,
      `Notes: ${values.get('notes') || 'None'}`,
    ].join('\n')
    setMessageUrl(whatsappUrl(message))
  }

  return (
    <form className="form-card form-stack" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">Device information</span>
        <h2>Tell us about your device</h2>
        <p>Share a few details to start a conversation. Any assessment happens with the team.</p>
      </div>
      <fieldset className="choice-fieldset">
        <legend>Device brand</legend>
        <div className="choice-pills">
          {brands.map((brand) => <button key={brand} type="button" className={`choice-pill${selectedBrand === brand ? ' is-selected' : ''}`} aria-pressed={selectedBrand === brand} onClick={() => setSelectedBrand(brand)}>{brand}</button>)}
        </div>
      </fieldset>
      <div className="form-grid">
        <label className="form-field">Device model<input name="model" placeholder="e.g. phone or laptop model" required /></label>
        <label className="form-field">Storage <span className="field-optional">(if known)</span><input name="storage" placeholder="e.g. 256 GB" /></label>
      </div>
      <fieldset className="choice-fieldset">
        <legend>Condition</legend>
        <div className="choice-pills">
          {conditions.map((condition) => <button key={condition} type="button" className={`choice-pill${selectedCondition === condition ? ' is-selected' : ''}`} aria-pressed={selectedCondition === condition} onClick={() => setSelectedCondition(condition)}>{condition}</button>)}
        </div>
      </fieldset>
      <div className="form-grid">
        <label className="form-field">Your name<input name="name" autoComplete="name" required /></label>
        <label className="form-field">Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
      </div>
      <label className="form-field">What device are you interested in? <span className="field-optional">(optional)</span><input name="upgrade" /></label>
      <label className="form-field">Additional notes <span className="field-optional">(optional)</span><textarea name="notes" rows="3" /></label>
      <button className="button button-dark form-submit" type="submit" disabled={!selectedBrand || !selectedCondition}>Prepare trade-in enquiry <span aria-hidden="true">→</span></button>
      {(!selectedBrand || !selectedCondition) && <span className="form-hint">Choose a brand and condition to continue.</span>}
      <EnquiryResult href={messageUrl}>Continue in WhatsApp</EnquiryResult>
    </form>
  )
}

export function RepairForm() {
  const [messageUrl, setMessageUrl] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const message = [
      'Hello Valentine Mobile, I have a repair enquiry.',
      `Name: ${values.get('name')}`,
      `Phone: ${values.get('phone')}`,
      `Device: ${values.get('device')}`,
      `Issue: ${values.get('issue')}`,
      `Drop-off location: ${business.location.address}`,
      `Details: ${values.get('details')}`,
    ].join('\n')
    setMessageUrl(whatsappUrl(message))
  }

  return (
    <form className="form-card form-stack" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">Repair enquiry</span>
        <h2>Tell us what happened</h2>
        <p>Our team can discuss next steps. Submitting here prepares a message; it does not book an appointment.</p>
      </div>
      <div className="form-grid">
        <label className="form-field">Your name<input name="name" autoComplete="name" required /></label>
        <label className="form-field">Phone number<input name="phone" type="tel" autoComplete="tel" required /></label>
        <label className="form-field">Device make and model<input name="device" placeholder="e.g. phone or laptop model" required /></label>
        <label className="form-field">Issue type
          <select name="issue" defaultValue="" required>
            <option value="" disabled>Select an issue</option>
            <option>Screen or display</option>
            <option>Battery or charging</option>
            <option>Audio or camera</option>
            <option>Software or diagnostics</option>
            <option>Water or impact damage</option>
            <option>Other / not sure</option>
          </select>
        </label>
      </div>
      <p className="form-hint">Repair enquiries are for {business.location.address}</p>
      <label className="form-field">Describe the issue<textarea name="details" rows="4" required /></label>
      <button className="button button-dark form-submit" type="submit">Prepare repair enquiry <span aria-hidden="true">→</span></button>
      <EnquiryResult href={messageUrl}>Continue in WhatsApp</EnquiryResult>
    </form>
  )
}
