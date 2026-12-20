import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { TRACTOR_MODELS } from '../../data/tractors';
import { IMPLEMENTS_CATALOG } from '../../data/implements';
import { soundEngine } from '../../utils/soundDesign';

export type EnquiryType =
  | 'New Tractor Quotation'
  | 'Showroom Visit & Test Drive'
  | 'Agricultural Implements'
  | 'Exchange / Finance Assistance'
  | 'Service & Genuine Parts';

interface EnquiryFormProps {
  preselectedModel?: string;
  preselectedType?: EnquiryType;
  heading?: string;
  subheading?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'no-backend' | 'error';

export function EnquiryForm({
  preselectedModel = '',
  preselectedType = 'New Tractor Quotation',
  heading = 'REQUEST A QUOTATION OR SHOWROOM CONSULTATION',
  subheading = 'Reach Sri Sankar Motors directly in Maneswar, Odisha for verified on-road pricing, implement matching, and dealership support.',
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [tractorModel, setTractorModel] = useState(preselectedModel || TRACTOR_MODELS[8].name);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(preselectedType);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  useEffect(() => {
    if (preselectedModel) setTractorModel(preselectedModel);
  }, [preselectedModel]);

  useEffect(() => {
    if (preselectedType) setEnquiryType(preselectedType);
  }, [preselectedType]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    const digits = phone.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!location.trim()) next.location = 'Please enter your village, block, or city.';
    if (!tractorModel.trim()) next.tractorModel = 'Please choose a tractor or implement.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildSummaryText = () =>
    [
      `Hello ${BUSINESS_INFO.companyName} (${BUSINESS_INFO.showroomBrand}),`,
      `Enquiry Type: ${enquiryType}`,
      `Name: ${name.trim() || 'Customer'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Location: ${location.trim() || 'Odisha'}`,
      `Model / Equipment: ${tractorModel}`,
      `Message: ${message.trim() || 'Requesting latest dealership quotation & availability.'}`,
    ].join('\n');

  const encodedSummary = encodeURIComponent(buildSummaryText());
  const whatsappUrl = `${BUSINESS_INFO.contact.whatsappHref}?text=${encodedSummary}`;
  const mailtoUrl = `${BUSINESS_INFO.contact.mailtoHref}?subject=${encodeURIComponent(
    `${enquiryType} — ${tractorModel}`
  )}&body=${encodedSummary}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playMechanicalClick();
    if (!validate()) return;

    const endpoint = BUSINESS_INFO.enquiryBackend.endpointUrl.trim();
    if (!endpoint) {
      // Strictly avoid pretending backend submission succeeded without an active server endpoint
      setStatus('no-backend');
      return;
    }

    setStatus('submitting');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          dealership: BUSINESS_INFO.companyName,
          name: name.trim(),
          phone: phone.trim(),
          location: location.trim(),
          tractorModel,
          enquiryType,
          message: message.trim(),
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus('success');
      setName('');
      setPhone('');
      setLocation('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const modelOptions = [
    ...TRACTOR_MODELS.map((m) => `${m.name} (${m.hp})`),
    ...IMPLEMENTS_CATALOG.map((imp) => `${imp.name} [${imp.category}]`),
  ];

  return (
    <div id="enquiry" className="glass-panel rounded-2xl p-6 sm:p-10 border border-white/10 shadow-2xl">
      <div className="mb-8">
        <div className="text-[11px] font-mono uppercase tracking-[0.26em] text-mahindraRed">
          Direct Dealership Enquiry · Sri Sankar Motors
        </div>
        <h2 className="mt-1 font-display font-black uppercase tracking-[-0.02em] text-3xl sm:text-4xl text-white">
          {heading}
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-metallicSilver max-w-2xl leading-relaxed">
          {subheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-mono uppercase tracking-wider text-metallicSilver mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rajesh Kumar Sahu"
            className="w-full rounded-xl bg-obsidian border border-white/15 focus:border-mahindraRed focus:outline-none px-4 py-3 text-sm text-white placeholder:text-metallicSilver/45"
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-mono uppercase tracking-wider text-metallicSilver mb-1.5">
            Phone Number *
          </label>
          <input
            id="enq-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full rounded-xl bg-obsidian border border-white/15 focus:border-mahindraRed focus:outline-none px-4 py-3 text-sm text-white placeholder:text-metallicSilver/45"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enq-location" className="block text-xs font-mono uppercase tracking-wider text-metallicSilver mb-1.5">
            Village / Town / District *
          </label>
          <input
            id="enq-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Maneswar, Sambalpur, Odisha"
            className="w-full rounded-xl bg-obsidian border border-white/15 focus:border-mahindraRed focus:outline-none px-4 py-3 text-sm text-white placeholder:text-metallicSilver/45"
          />
          {errors.location && <p className="mt-1 text-xs text-red-400">{errors.location}</p>}
        </div>

        <div>
          <label htmlFor="enq-type" className="block text-xs font-mono uppercase tracking-wider text-metallicSilver mb-1.5">
            Enquiry Type
          </label>
          <select
            id="enq-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
            className="w-full rounded-xl bg-obsidian border border-white/15 focus:border-mahindraRed focus:outline-none px-4 py-3 text-sm text-white"
          >
            <option value="New Tractor Quotation">New Tractor Quotation</option>
            <option value="Showroom Visit & Test Drive">Showroom Visit &amp; Test Drive</option>
            <option value="Agricultural Implements">Agricultural Implements</option>
            <option value="Exchange / Finance Assistance">Exchange / Finance Assistance</option>
            <option value="Service & Genuine Parts">Service &amp; Genuine Parts</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="enq-model" className="block text-xs font-mono uppercase tracking-wider text-metallicSilver mb-1.5">
            Tractor Model or Implement *
          </label>
          <select
            id="enq-model"
            value={tractorModel}
            onChange={(e) => setTractorModel(e.target.value)}
            className="w-full rounded-xl bg-obsidian border border-white/15 focus:border-mahindraRed focus:outline-none px-4 py-3 text-sm text-white"
          >
            {modelOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.tractorModel && <p className="mt-1 text-xs text-red-400">{errors.tractorModel}</p>}
        </div>

        <div className="md:col-span-2">
          <label htmlFor="enq-message" className="block text-xs font-mono uppercase tracking-wider text-metallicSilver mb-1.5">
            Message / Field Requirements
          </label>
          <textarea
            id="enq-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Mention preferred 2WD/4WD configuration, crops, or implements needed..."
            className="w-full rounded-xl bg-obsidian border border-white/15 focus:border-mahindraRed focus:outline-none px-4 py-3 text-sm text-white placeholder:text-metallicSilver/45"
          />
        </div>

        {/* Status Feedback */}
        {status === 'success' && (
          <div className="md:col-span-2 rounded-2xl bg-emerald-500/10 border border-emerald-400/40 p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-white">
              Your enquiry has been transmitted to the configured dealership endpoint. For immediate
              assistance, call {BUSINESS_INFO.contact.phoneDisplay}.
            </div>
          </div>
        )}

        {status === 'no-backend' && (
          <div className="md:col-span-2 rounded-2xl bg-amber-500/10 border border-amber-400/40 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-white/95 space-y-2">
              <p>
                Details validated! No automated server CRM webhook is configured on this static
                preview, so your request has not been stored on a server. Send it directly via
                WhatsApp or Email below with one click:
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="md:col-span-2 rounded-2xl bg-red-500/10 border border-red-400/40 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-white">
              Could not reach the configured enquiry server. Please send directly via WhatsApp or
              call {BUSINESS_INFO.contact.phoneDisplay}.
            </div>
          </div>
        )}

        {/* Submit & Direct Channels */}
        <div className="md:col-span-2 flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-mahindraRed hover:bg-red-600 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors"
          >
            {status === 'submitting' ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>Prepare &amp; Submit Enquiry</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Direct</span>
          </a>

          <a
            href={BUSINESS_INFO.contact.telHref}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-charcoal hover:bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <Phone className="w-4 h-4 text-mahindraRed" />
            <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
