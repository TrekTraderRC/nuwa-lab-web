'use client';
import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim() ?? '';
const formReady = /^[a-zA-Z0-9]+$/.test(formId) && formId !== 'YOUR_FORM_ID';
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'missing';
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formReady) { setStatus('missing'); return; }
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, { method: 'POST', body: data, headers: { Accept: 'application/json' }});
      if (!response.ok) { setStatus('error'); return; }
      form.reset(); setStatus('sent');
    } catch { setStatus('error'); }
  }
  return <form className="contact-form" onSubmit={onSubmit}>
    <div className="form-row"><label>Full name <span>*</span><input name="name" autoComplete="name" placeholder="Your name" required maxLength={160}/></label><label>Email address <span>*</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={250}/></label></div>
    <label>Organisation<input name="organisation" autoComplete="organization" placeholder="Company, institution or organisation" maxLength={200}/></label>
    <label>Area of interest<select name="interest" defaultValue=""><option value="" disabled>Select a topic</option><option value="Healthcare AI">Healthcare AI / NDIS</option><option value="Auslan AI">Auslan / Accessibility AI</option><option value="Research">Research collaboration</option><option value="Venture">Venture / commercial partnership</option><option value="Other">Other enquiry</option></select></label>
    <label>How can we help? <span>*</span><textarea name="message" rows={6} placeholder="Tell us a little about the challenge, idea or collaboration you have in mind…" required maxLength={5000}/></label>
    <label className="check-label"><input name="consent" type="checkbox" value="Yes" required/><span>I agree that NUWA Lab may use the information in this message to respond to my enquiry. <span className="required">*</span></span></label>
    <button className="button button-primary form-submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowUpRight size={17}/></button>
    {status === 'missing' && <div className="form-alert warning" role="status"><AlertCircle size={19}/> Form is not connected yet. Add your Formspree ID to <code>NEXT_PUBLIC_FORMSPREE_ID</code> before publishing.</div>}
    {status === 'sent' && <div className="form-alert success" role="status"><CheckCircle2 size={19}/> Thank you — your enquiry has been submitted.</div>}
    {status === 'error' && <div className="form-alert warning" role="alert"><AlertCircle size={19}/> Submission could not be completed. Please try again later.</div>}
    <p className="form-footnote">Form submissions are handled by Formspree when configured. Please do not include sensitive healthcare or client information.</p>
  </form>;
}
