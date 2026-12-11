import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Building2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { Reveal } from '../components/Motion.jsx';
import { api } from '../services/api.js';

const INITIAL_FORM = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  serviceInterest: 'Railway Infrastructure',
  projectLocation: '',
  message: ''
};

export default function ContactPage({ company }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const contact = company?.contact || {
    address: 'Alok Nagar, Varanasi, Uttar Pradesh',
    phone: '+91 9161301111',
    email: 'contact@sumruninfratech.com',
    workingHours: 'Monday – Saturday, 9:00 AM – 6:30 PM IST'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');
    try {
      const res = await api.submitInquiry(form);
      setSuccessMsg(`${res.message} Reference ID: ${res.referenceId}`);
      setForm(INITIAL_FORM);
    } catch (err) {
      setErrorMsg(
        err.message || 'Could not submit inquiry. Please verify your details and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="Reach our Varanasi head office for railway infrastructure works, civil construction tenders, and project execution inquiries."
        breadcrumbLabel="Contact"
      />

      <section className="section">
        <div className="container contact-grid">
          {/* Corporate Details */}
          <Reveal>
            <div className="contact-info-box">
              <p className="eyebrow">Corporate Office</p>
              <h2 style={{ fontSize: '1.6rem', marginBottom: '0.45rem', color: 'var(--bg-navy)' }}>
                Sumrun Infratech Private Limited
              </h2>
              <p className="prose-body" style={{ fontSize: '0.9rem', marginBottom: '1.1rem' }}>
                Civil Infrastructure &bull; Construction &bull; Engineering
              </p>

              <div className="contact-info-item">
                <div className="contact-icon-tile">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="contact-info-label">Registered Office</div>
                  <div className="contact-info-val">{contact.address}</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-tile">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact-info-label">Phone</div>
                  <div className="contact-info-val">
                    <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>{contact.phone}</a>
                  </div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-tile">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-val">
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-tile">
                  <Clock size={18} />
                </div>
                <div>
                  <div className="contact-info-label">Office Hours</div>
                  <div className="contact-info-val">{contact.workingHours}</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-tile">
                  <Building2 size={18} />
                </div>
                <div>
                  <div className="contact-info-label">Active Project Sites</div>
                  <div className="contact-info-val">
                    Kolhapur, Maharashtra &bull; Mukerian, Punjab
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Dynamic Inquiry Form */}
          <Reveal delay={120}>
            <div className="form-box">
              <p className="eyebrow">Project Consultation</p>
              <h2 style={{ fontSize: '1.6rem', marginBottom: '0.45rem', color: 'var(--bg-navy)' }}>
                Submit an Engineering Inquiry
              </h2>
              <p className="prose-body" style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Share your project scope, location, and contact details. Inquiries are logged directly with our project management desk.
              </p>

              {successMsg && <div className="alert alert-success">{successMsg}</div>}
              {errorMsg && <div className="alert alert-error">{errorMsg}</div>}

              <form onSubmit={handleSubmit}>
                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Arvind Verma"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="organization">Organization / Department</label>
                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      value={form.organization}
                      onChange={handleChange}
                      placeholder="Company or agency name"
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="field">
                    <label htmlFor="serviceInterest">Service Category *</label>
                    <select
                      id="serviceInterest"
                      name="serviceInterest"
                      value={form.serviceInterest}
                      onChange={handleChange}
                    >
                      <option value="Railway Infrastructure">Railway Infrastructure</option>
                      <option value="Building & Structural Construction">
                        Building &amp; Structural Construction
                      </option>
                      <option value="Road & External Development">
                        Road &amp; External Development
                      </option>
                      <option value="RCC & Foundation Works">RCC &amp; Foundation Works</option>
                      <option value="Retaining & Ancillary Works">
                        Retaining &amp; Ancillary Works
                      </option>
                      <option value="General Civil Inquiry">General Civil Inquiry</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="projectLocation">Project Location</label>
                    <input
                      id="projectLocation"
                      name="projectLocation"
                      type="text"
                      value={form.projectLocation}
                      onChange={handleChange}
                      placeholder="City / State"
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="message">Scope of Work / Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Briefly describe the project requirements, estimated timeline, or tender scope..."
                  />
                </div>

                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Submitting Inquiry...' : 'Submit Project Inquiry'}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
