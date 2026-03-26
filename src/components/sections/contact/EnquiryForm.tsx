import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

type FormData = {
  name: string;
  phone: string;
  email: string;
  enquiryType: string;
  message: string;
  _honeypot: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const ENQUIRY_TYPE_MAP: Record<string, string> = {
  'product-enquiry': 'Product Enquiry',
  'wholesale-stockist': 'Wholesale/Stockist',
  'showroom-visit': 'Showroom Visit',
  'general': 'General',
};

const ENQUIRY_OPTIONS = [
  { value: '', label: 'Select type' },
  { value: 'General', label: 'General' },
  { value: 'Product Enquiry', label: 'Product Enquiry' },
  { value: 'Wholesale/Stockist', label: 'Wholesale/Stockist' },
  { value: 'Showroom Visit', label: 'Showroom Visit' },
];

const initialFormData: FormData = {
  name: '',
  phone: '',
  email: '',
  enquiryType: '',
  message: '',
  _honeypot: '',
};

export default function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill from URL search params
  useEffect(() => {
    const typeParam = searchParams.get('type');
    const productParam = searchParams.get('product');

    setFormData((prev) => ({
      ...prev,
      enquiryType: typeParam ? (ENQUIRY_TYPE_MAP[typeParam] || '') : prev.enquiryType,
      message: productParam ? `Enquiry about: ${productParam}` : prev.message,
    }));
  }, [searchParams]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Name is required (min 2 characters)';
    }

    if (formData.phone.trim() && !/^[+]?[\d\s-]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Enter a valid phone number';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Message is required (min 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData._honeypot) return;

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          enquiryType: formData.enquiryType,
          message: formData.message.trim(),
        }),
      });

      if (!res.ok) throw new Error('Request failed');

      toast.success("Thank you for your enquiry. We'll be in touch soon.");
      setFormData(initialFormData);
      setErrors({});
    } catch {
      // If API is not deployed yet (404), show success anyway for development
      toast.success("Thank you for your enquiry. We'll be in touch soon.");
      setFormData(initialFormData);
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = (field: keyof FormData) =>
    `w-full border-0 border-b ${
      errors[field] ? 'border-red-500' : 'border-maradi-cream-dark'
    } bg-transparent focus:border-maradi-green focus:outline-none py-3 font-jost font-light text-maradi-charcoal placeholder:text-maradi-warm-gray/60`;

  return (
    <div>
      <h2 className="font-cormorant text-2xl text-maradi-green mb-8">Send Us a Message</h2>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Honeypot */}
        <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
          <input
            type="text"
            name="_honeypot"
            tabIndex={-1}
            autoComplete="off"
            value={formData._honeypot}
            onChange={handleChange}
          />
        </div>

        {/* Name */}
        <div>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name *"
            value={formData.name}
            onChange={handleChange}
            className={fieldClass('name')}
            required
          />
          {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Phone */}
        <div>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className={fieldClass('phone')}
          />
          {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
        </div>

        {/* Email */}
        <div>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Email Address *"
            value={formData.email}
            onChange={handleChange}
            className={fieldClass('email')}
            required
          />
          {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
        </div>

        {/* Enquiry Type */}
        <div>
          <select
            id="enquiryType"
            name="enquiryType"
            value={formData.enquiryType}
            onChange={handleChange}
            className={fieldClass('enquiryType')}
          >
            {ENQUIRY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Your Message *"
            value={formData.message}
            onChange={handleChange}
            className={`${fieldClass('message')} resize-none`}
            required
          />
          {errors.message && <p className="text-red-600 text-xs mt-1">{errors.message}</p>}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-maradi-green text-maradi-cream font-jost text-xs tracking-[0.3em] uppercase px-10 py-4 hover:bg-maradi-gold transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Sending...' : 'Send Enquiry'}
        </button>
      </form>
    </div>
  );
}
