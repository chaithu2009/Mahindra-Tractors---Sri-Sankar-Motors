import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, MapPin, ShieldCheck, Upload } from 'lucide-react';
import { BUSINESS_INFO, OWNERS, type OwnerProfile } from '../../data/business';
import { FaqAccordion } from '../../components/FAQ/FaqAccordion';

const ABOUT_PHOTO_1_SRC = '/images/about/about-photo-1.jpg';
const ABOUT_PHOTO_2_SRC = '/images/about/about-photo-2.jpg';

function LeadershipProfileCard({ owner }: { owner: OwnerProfile }) {
  const [src, setSrc] = useState(owner.photoSlotPath);
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSrc(URL.createObjectURL(file));
    setMissing(false);
    setLoaded(true);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col sm:flex-row gap-6 items-center">
      <div className="relative w-44 h-52 shrink-0 rounded-xl overflow-hidden border border-mahindraRed/45 bg-charcoal flex flex-col items-center justify-center text-center">
        {!missing && (
          <img
            src={src}
            alt={owner.fullName}
            onLoad={() => setLoaded(true)}
            onError={() => {
              setMissing(true);
              setLoaded(false);
            }}
            className={`absolute inset-0 w-full h-full object-cover ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
        {!loaded && (
          <div className="p-4">
            <div className="w-20 h-20 mx-auto rounded-full border border-mahindraRed bg-mahindraRed/10 flex items-center justify-center font-display font-extrabold text-2xl text-white">
              {owner.initials}
            </div>
            <p className="mt-3 text-[11px] font-mono uppercase tracking-wider text-metallicSilver">
              Editable Portrait
            </p>
          </div>
        )}
        <label className="relative z-10 mt-auto mb-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-black/80 hover:bg-mahindraRed text-[11px] font-medium text-white cursor-pointer transition-colors">
          <Upload className="w-3.5 h-3.5" />
          <span>Upload Photo</span>
          <input type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
        </label>
      </div>

      <div>
        <div className="text-xs font-mono uppercase tracking-[0.22em] text-mahindraRed">
          {owner.roleTitle}
        </div>
        <h2 className="mt-1 font-display font-extrabold text-3xl text-white">{owner.fullName}</h2>
        <p className="mt-3 text-sm text-metallicSilver leading-relaxed">{owner.bio}</p>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050506] text-white pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-14 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed">
              <Award className="w-4 h-4" />
              <span>23+ Years in the Tractor Industry</span>
            </div>
            <h1 className="font-display font-black uppercase tracking-[-0.02em] leading-[0.94] text-4xl sm:text-6xl text-white">
              BUILT ON EXPERIENCE. <span className="text-mahindraRed">DRIVEN BY TRUST.</span>
            </h1>
            <div className="w-14 h-[2px] bg-mahindraRed rounded-full" />
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              {BUSINESS_INFO.trustDescription}
            </p>
            <div className="rounded-xl bg-charcoal border border-white/10 p-4 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-mahindraRed shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-metallicSilver">
                <span className="font-semibold text-white block">{BUSINESS_INFO.companyName}</span>
                <span>{BUSINESS_INFO.address.fullSingleLine}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/tractors"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md mahindra-btn-outline text-white text-xs font-semibold uppercase tracking-wider"
              >
                <span>Browse Tractor Range</span>
                <ArrowRight className="w-4 h-4 text-mahindraRed" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-white/15 hover:border-white/40 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Contact Showroom</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            <div className="relative w-full h-64 sm:h-72 rounded-2xl border border-white/12 overflow-hidden bg-[#08080b]">
              <img
                src={ABOUT_PHOTO_1_SRC}
                alt="Sri Sankar Motors Showroom — Dunguripali"
                className="w-full h-full object-cover object-[50%_26%] transition-transform duration-500"
              />
            </div>

            <div className="relative w-full h-64 sm:h-72 rounded-2xl border border-white/12 overflow-hidden bg-[#08080b]">
              <img
                src={ABOUT_PHOTO_2_SRC}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-35 scale-110 pointer-events-none"
              />
              <img
                src={ABOUT_PHOTO_2_SRC}
                alt="Sri Sankar Motors Tractor Delivery & Team — Dunguripali"
                className="relative z-10 w-full h-full object-contain transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-mono uppercase tracking-[0.26em] text-mahindraRed mb-2">
            Dealership Leadership
          </div>
          <h2 className="font-display font-black uppercase text-3xl sm:text-4xl text-white mb-8">
            LEADERSHIP DRIVEN BY FARMER RELATIONSHIPS
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {OWNERS.map((owner) => (
              <LeadershipProfileCard key={owner.id} owner={owner} />
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 sm:p-10 border border-white/10">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-mahindraRed mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Why Choose Mahindra</span>
          </div>
          <h2 className="font-display font-black uppercase text-3xl text-white mb-6">
            DEPENDABLE TRACTORS. HONEST GUIDANCE.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-metallicSilver">
            <div>
              <h3 className="font-semibold text-white mb-1">Performance &amp; Torque</h3>
              <p>
                Extra Long Stroke (ELS) and M-Zip diesel engines deliver consistent torque across
                wetland puddling, deep tillage, and rural haulage.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">Complete Application Fit</h3>
              <p>
                From 15 HP Yuvraj mini tractors and narrow JIVO / OJA 4WDs to 57 HP Arjun Novo
                commercial powerhouses paired with matching implements.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">23+ Years Customer Assistance</h3>
              <p>
                Hands-on consultation in Maneswar, Halipali, Odisha so every farmer chooses the
                exact horsepower, drive type, and implement width for their land.
              </p>
            </div>
          </div>
        </div>

        <FaqAccordion />
      </div>
    </div>
  );
}
