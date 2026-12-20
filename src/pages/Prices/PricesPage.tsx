import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BadgeIndianRupee, CheckCircle2, Phone } from 'lucide-react';
import { TRACTOR_MODELS } from '../../data/tractors';
import { BUSINESS_INFO } from '../../data/business';
import { EnquiryForm } from '../../components/Enquiry/EnquiryForm';

export function PricesPage() {
  const [searchParams] = useSearchParams();
  const initialModel = searchParams.get('model') || TRACTOR_MODELS[12].name;
  const [selectedModelName, setSelectedModelName] = useState(initialModel);

  const selectedModel =
    TRACTOR_MODELS.find((m) => m.name === selectedModelName) || TRACTOR_MODELS[12];

  return (
    <div className="min-h-screen bg-[#050506] text-white pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
            <BadgeIndianRupee className="w-4 h-4" />
            <span>Official Dealership Price Discovery</span>
          </div>
          <h1 className="font-display font-black uppercase tracking-[-0.02em] text-4xl sm:text-6xl text-white">
            GET THE <span className="text-mahindraRed">LATEST PRICE</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-metallicSilver leading-relaxed">
            Final on-road pricing depends on your chosen 2WD or 4WD variant, steering/clutch
            options, state subsidies, and implement pairing. Select a model to request an official
            quotation from Sri Sankar Motors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-white/10">
            <label
              htmlFor="price-model-select"
              className="block text-xs font-mono uppercase tracking-wider text-mahindraRed mb-2"
            >
              Choose Mahindra Model
            </label>
            <select
              id="price-model-select"
              value={selectedModelName}
              onChange={(e) => setSelectedModelName(e.target.value)}
              className="w-full rounded-lg bg-obsidian border border-white/15 focus:border-mahindraRed px-4 py-3 text-sm text-white mb-5"
            >
              {TRACTOR_MODELS.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name} ({m.hp} · {m.driveAvailability})
                </option>
              ))}
            </select>

            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-obsidian mb-5 border border-white/10">
              <img
                src={selectedModel.image}
                alt={selectedModel.name}
                className="w-full h-full object-cover"
              />
            </div>

            <h2 className="font-display font-extrabold text-2xl text-white">{selectedModel.name}</h2>
            <p className="text-xs font-mono text-mahindraRed mt-0.5">
              {selectedModel.hp} · {selectedModel.maxTorque} · {selectedModel.hydraulics}
            </p>

            <div className="mt-4 space-y-2 text-xs text-metallicSilver">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-mahindraRed shrink-0" />
                <span>Official quotation prepared by Sri Sankar Motors, Maneswar</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-mahindraRed shrink-0" />
                <span>Variant breakdown for 2WD / 4WD &amp; implement combos</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-mahindraRed shrink-0" />
                <span>Finance &amp; exchange consultation available at showroom</span>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.contact.telHref}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-md mahindra-btn-outline text-white text-xs font-semibold uppercase tracking-wider"
            >
              <Phone className="w-4 h-4 text-mahindraRed" />
              <span>Call for Instant Quote: {BUSINESS_INFO.contact.phoneDisplay}</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              preselectedModel={`${selectedModel.name} (${selectedModel.hp})`}
              preselectedType="New Tractor Quotation"
              heading="REQUEST A QUOTATION"
              subheading="Submit your contact details and village/district to receive the latest on-road price for your selected Mahindra model."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
