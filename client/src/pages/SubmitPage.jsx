import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CATEGORIES = ['Food', 'Retail', 'Services', 'Health', 'Entertainment', 'Accommodation', 'Other'];

function Field({ label, required, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export default function SubmitPage() {
  const [form, setForm] = useState({
    name: '', category: '', address: '', city: '', zip: '',
    phone: '', website: '', hours: '', description: '', owner_email: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverError, setServerError] = useState('');

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Business name is required';
    if (!form.address.trim()) errs.address = 'Address is required';
    if (form.owner_email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.owner_email)) {
      errs.owner_email = 'Enter a valid email address';
    }
    if (form.website && !/^https?:\/\/.+/.test(form.website)) {
      errs.website = 'Website must start with http:// or https://';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('loading');
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.errors?.join(', ') || 'Submission failed');
        setStatus('error');
      } else {
        setStatus('success');
      }
    } catch {
      setServerError('Network error. Please try again.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Submission received!</h1>
        <p className="text-gray-500 mb-6">
          Thank you for contributing to JackiNet. Your listing will be reviewed and added to the directory.
        </p>
        <Link to="/" className="btn-primary inline-block">← Back to directory</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Add or Claim a Listing</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Submit a new business or claim an existing listing to update its information.
          All submissions are reviewed before publishing.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card p-6 space-y-5" noValidate>
        {serverError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm">
            {serverError}
          </div>
        )}

        <Field label="Business Name" required error={errors.name}>
          <input
            type="text" value={form.name} onChange={set('name')}
            className={`input-field ${errors.name ? 'border-red-400' : ''}`}
            placeholder="e.g. Onslow County Coffee Co."
          />
        </Field>

        <Field label="Category">
          <select value={form.category} onChange={set('category')} className="input-field">
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="Street Address" required error={errors.address}>
          <input
            type="text" value={form.address} onChange={set('address')}
            className={`input-field ${errors.address ? 'border-red-400' : ''}`}
            placeholder="e.g. 123 Western Blvd"
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="City">
            <input
              type="text" value={form.city} onChange={set('city')}
              className="input-field" placeholder="Jacksonville"
            />
          </Field>
          <Field label="ZIP Code">
            <input
              type="text" value={form.zip} onChange={set('zip')}
              className="input-field" placeholder="28540"
              maxLength={10}
            />
          </Field>
        </div>

        <Field label="Phone">
          <input
            type="tel" value={form.phone} onChange={set('phone')}
            className="input-field" placeholder="(910) 555-0100"
          />
        </Field>

        <Field label="Website" error={errors.website}>
          <input
            type="url" value={form.website} onChange={set('website')}
            className={`input-field ${errors.website ? 'border-red-400' : ''}`}
            placeholder="https://yourbusiness.com"
          />
        </Field>

        <Field label="Hours">
          <textarea
            value={form.hours} onChange={set('hours')}
            className="input-field resize-none" rows={3}
            placeholder="Mon–Fri 9am–6pm, Sat 10am–4pm, Sun closed"
          />
        </Field>

        <Field label="Description">
          <textarea
            value={form.description} onChange={set('description')}
            className="input-field resize-none" rows={4}
            placeholder="Brief description of your business..."
            maxLength={500}
          />
          <p className="text-xs text-gray-400 text-right mt-1">{form.description.length}/500</p>
        </Field>

        <Field label="Your Email (optional)" error={errors.owner_email}>
          <input
            type="email" value={form.owner_email} onChange={set('owner_email')}
            className={`input-field ${errors.owner_email ? 'border-red-400' : ''}`}
            placeholder="owner@example.com"
          />
          <p className="text-xs text-gray-400 mt-1">We'll only use this to contact you about your listing.</p>
        </Field>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-primary w-full py-3 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? 'Submitting…' : 'Submit Listing'}
        </button>
      </form>
    </div>
  );
}
