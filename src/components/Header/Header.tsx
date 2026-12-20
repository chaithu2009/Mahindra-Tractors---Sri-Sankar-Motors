import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { TRACTOR_FAMILIES, TRACTOR_MODELS } from '../../data/tractors';
import { IMPLEMENTS_CATALOG } from '../../data/implements';
import { soundEngine } from '../../utils/soundDesign';

interface HeaderProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

type DropdownKey = 'tractors' | 'innovation' | 'about' | 'support' | null;

export function Header({ soundEnabled, onToggleSound }: HeaderProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setOpenDropdown(null);
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  const matchingTractors = searchQuery.trim()
    ? TRACTOR_MODELS.filter(
        (m) =>
          m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.family.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.hp.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const matchingImplements = searchQuery.trim()
    ? IMPLEMENTS_CATALOG.filter(
        (i) =>
          i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          i.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 3)
    : [];

  const isTractorsActive =
    location.pathname.startsWith('/tractors') ||
    location.pathname === '/compare' ||
    location.pathname === '/implements';
  const isInnovationActive = location.pathname === '/innovation';
  const isAboutActive =
    location.pathname === '/about' ||
    location.pathname === '/media' ||
    location.pathname === '/blogs';
  const isSupportActive =
    location.pathname === '/contact' || location.pathname === '/prices';

  const navLinkClass = (active: boolean) =>
    `relative inline-flex items-center gap-1.5 text-[14px] font-medium tracking-wide py-5 transition-colors ${
      active ? 'text-white' : 'text-white/80 hover:text-white'
    }`;

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#050506]/90 backdrop-blur-xl">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Left: Official Selected Red Oval Mahindra Emblem & Dealership Identity */}
          <Link
            to="/"
            onClick={() => soundEngine.playMechanicalClick()}
            className="flex items-center gap-3 shrink-0 group"
          >
            <img
              src="/images/brand/mahindra-oval-emblem.webp"
              alt="Mahindra Tractors"
              className="h-7 sm:h-8 w-auto object-contain shrink-0"
            />
            <img
              src="/images/brand/mahindra-wordmark.webp"
              alt="Mahindra"
              className="h-[18px] sm:h-[21px] w-auto object-contain shrink-0"
            />
            <span className="hidden sm:inline-block h-4 w-px bg-white/15" />
            <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-[0.2em] text-metallicSilver group-hover:text-white transition-colors">
              {BUSINESS_INFO.companyName}
            </span>
          </Link>

          {/* Center Navigation: Tractors, Innovation, About Us, Support */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8 lg:gap-10">
            {/* Tractors */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('tractors')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/tractors"
                onClick={() => soundEngine.playMechanicalClick()}
                className={navLinkClass(isTractorsActive)}
              >
                <span>Tractors</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                {isTractorsActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-mahindraRed rounded-full" />
                )}
              </NavLink>

              {openDropdown === 'tractors' && (
                <div className="absolute left-0 top-full pt-1 w-[500px]">
                  <div className="rounded-2xl bg-[#0c0c0f]/95 backdrop-blur-2xl border border-white/12 p-4 shadow-2xl grid grid-cols-2 gap-2">
                    {TRACTOR_FAMILIES.map((fam) => (
                      <Link
                        key={fam.id}
                        to={`/tractors?family=${encodeURIComponent(fam.id)}`}
                        onClick={() => soundEngine.playMechanicalClick()}
                        className="p-2.5 rounded-xl hover:bg-white/5 border border-transparent hover:border-mahindraRed/50 transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display font-bold text-sm text-white">
                            {fam.label}
                          </span>
                          <span className="text-[11px] font-mono text-mahindraRed">
                            {fam.hpRange}
                          </span>
                        </div>
                        <p className="text-[11px] text-metallicSilver line-clamp-1">
                          {fam.summary}
                        </p>
                      </Link>
                    ))}
                    <div className="col-span-2 pt-2.5 mt-1 border-t border-white/10 flex items-center justify-between text-xs">
                      <Link to="/implements" className="text-white/85 hover:text-mahindraRed font-medium">
                        Farm Implements →
                      </Link>
                      <Link to="/compare" className="text-white/85 hover:text-mahindraRed font-medium">
                        Compare Tractors →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Innovation */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('innovation')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/innovation"
                onClick={() => soundEngine.playMechanicalClick()}
                className={navLinkClass(isInnovationActive)}
              >
                <span>Innovation</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                {isInnovationActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-mahindraRed rounded-full" />
                )}
              </NavLink>

              {openDropdown === 'innovation' && (
                <div className="absolute left-0 top-full pt-1 w-72">
                  <div className="rounded-2xl bg-[#0c0c0f]/95 backdrop-blur-2xl border border-white/12 p-3 shadow-2xl space-y-1">
                    <Link
                      to="/innovation"
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white"
                    >
                      <div className="font-semibold">Engine &amp; Drivetrain Engineering</div>
                      <div className="text-[11px] text-metallicSilver">ELS, M-Zip, 2WD vs 4WD &amp; ADDC</div>
                    </Link>
                    <Link
                      to="/compare"
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white"
                    >
                      <div className="font-semibold">Specification Comparison Matrix</div>
                      <div className="text-[11px] text-metallicSilver">Compare HP, torque &amp; hydraulics</div>
                    </Link>
                    <Link
                      to="/implements"
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white"
                    >
                      <div className="font-semibold">Precision Implements</div>
                      <div className="text-[11px] text-metallicSilver">Rotavators, ploughs &amp; drills</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* About Us */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/about"
                onClick={() => soundEngine.playMechanicalClick()}
                className={navLinkClass(isAboutActive)}
              >
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                {isAboutActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-mahindraRed rounded-full" />
                )}
              </NavLink>

              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-1 w-72">
                  <div className="rounded-2xl bg-[#0c0c0f]/95 backdrop-blur-2xl border border-white/12 p-3 shadow-2xl space-y-1">
                    <Link to="/about" className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white">
                      <div className="font-semibold">Sri Sankar Motors Heritage</div>
                      <div className="text-[11px] text-metallicSilver">23+ years · Leadership &amp; Showroom</div>
                    </Link>
                    <Link to="/media" className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white">
                      <div className="font-semibold">Videos &amp; Media</div>
                      <div className="text-[11px] text-metallicSilver">Field demos &amp; farming stories</div>
                    </Link>
                    <Link to="/blogs" className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white">
                      <div className="font-semibold">Agricultural Blogs &amp; Guides</div>
                      <div className="text-[11px] text-metallicSilver">Maintenance &amp; crop guides</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Support */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('support')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/contact"
                onClick={() => soundEngine.playMechanicalClick()}
                className={navLinkClass(isSupportActive)}
              >
                <span>Support</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                {isSupportActive && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-mahindraRed rounded-full" />
                )}
              </NavLink>

              {openDropdown === 'support' && (
                <div className="absolute right-0 top-full pt-1 w-72">
                  <div className="rounded-2xl bg-[#0c0c0f]/95 backdrop-blur-2xl border border-white/12 p-3 shadow-2xl space-y-1">
                    <Link to="/prices" className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white">
                      <div className="font-semibold">Price Discovery &amp; Quotation</div>
                      <div className="text-[11px] text-metallicSilver">Request official dealership pricing</div>
                    </Link>
                    <Link to="/contact" className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white">
                      <div className="font-semibold">Maneswar Showroom &amp; Map</div>
                      <div className="text-[11px] text-metallicSilver">Visit Near PNB, Halipali, Odisha</div>
                    </Link>
                    <Link to="/blogs#faq" className="block px-3.5 py-2.5 rounded-xl hover:bg-white/5 text-xs text-white">
                      <div className="font-semibold">Dealership FAQs</div>
                      <div className="text-[11px] text-metallicSilver">Warranty, finance &amp; implements</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right: Search Icon & Hamburger Menu (always visible per reference images) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playMechanicalClick();
                setSearchOpen((v) => !v);
              }}
              aria-label="Search tractors and implements"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white/90 hover:text-mahindraRed hover:bg-white/5 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playMechanicalClick();
                setDrawerOpen(true);
              }}
              aria-label="Open navigation panel"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white/90 hover:text-mahindraRed hover:bg-white/5 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Clean Dark Search Overlay */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-[#08080a]/98 backdrop-blur-2xl px-5 py-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center gap-3 rounded-xl bg-charcoal border border-white/15 focus-within:border-mahindraRed px-4 py-2.5">
                <Search className="w-4 h-4 text-mahindraRed shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Mahindra models, HP, or implements (e.g. Yuvo Tech+, 575 DI, OJA, Rotavator)..."
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-metallicSilver/50 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  aria-label="Close search"
                  className="text-metallicSilver hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {(matchingTractors.length > 0 || matchingImplements.length > 0) && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {matchingTractors.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                        navigate(`/tractors/${m.id}`);
                      }}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-charcoal border border-white/10 hover:border-mahindraRed/60 text-left transition-colors"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white">{m.name}</div>
                        <div className="text-[11px] text-metallicSilver">{m.series}</div>
                      </div>
                      <span className="text-xs font-mono text-mahindraRed">{m.hp}</span>
                    </button>
                  ))}
                  {matchingImplements.map((imp) => (
                    <button
                      key={imp.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                        navigate('/implements');
                      }}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-charcoal border border-white/10 hover:border-mahindraRed/60 text-left transition-colors"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white">{imp.name}</div>
                        <div className="text-[11px] text-metallicSilver">{imp.category}</div>
                      </div>
                      <span className="text-[11px] font-mono text-metallicSilver">{imp.compatibleHp}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Full Slide-Over Hamburger Navigation Panel */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dealership Navigation Menu"
          className="fixed inset-0 z-[60] flex justify-end bg-black/80 backdrop-blur-md"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#09090b] border-l border-white/12 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto no-scrollbar"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div>
                  <img
                    src="/images/brand/mahindra-wordmark.webp"
                    alt="Mahindra"
                    className="h-5 w-auto object-contain mb-1.5"
                  />
                  <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-metallicSilver">
                    {BUSINESS_INFO.companyName}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation panel"
                  className="w-9 h-9 rounded-full bg-charcoal border border-white/15 hover:border-mahindraRed flex items-center justify-center text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* All Website Pages */}
              <div className="mt-6 space-y-1.5">
                {[
                  { to: '/', label: 'Home Showcase', sub: 'Mahindra Flagship & Scroll Experience' },
                  { to: '/tractors', label: 'Tractors Catalogue', sub: 'OJA, Yuvraj, JIVO, XP Plus, SP Plus, Yuvo Tech+, Arjun, Novo' },
                  { to: '/innovation', label: 'Innovation & Engineering', sub: 'Engines, 2WD / 4WD & Hydraulic Tech' },
                  { to: '/implements', label: 'Agricultural Implements', sub: 'Rotavators, Cultivators, Ploughs & Harvesters' },
                  { to: '/compare', label: 'Compare Tractors', sub: 'Side-by-side verified specs' },
                  { to: '/prices', label: 'Tractor Prices & Quotation', sub: 'Official Sri Sankar Motors quote' },
                  { to: '/about', label: 'About Us', sub: '23+ Years Leadership & Showroom' },
                  { to: '/media', label: 'Videos & Media', sub: 'Demonstrations & field stories' },
                  { to: '/blogs', label: 'Agri Blogs & FAQs', sub: 'Guides, maintenance & answers' },
                  { to: '/contact', label: 'Support & Showroom', sub: 'Maneswar, Halipali, Odisha Map & Enquiry' },
                ].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => {
                      soundEngine.playMechanicalClick();
                      setDrawerOpen(false);
                    }}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                        isActive
                          ? 'bg-mahindraRed/15 border-mahindraRed text-white'
                          : 'bg-charcoal/50 border-white/8 hover:border-mahindraRed/50 text-white/90'
                      }`
                    }
                  >
                    <div>
                      <div className="text-sm font-semibold">{link.label}</div>
                      <div className="text-[11px] text-metallicSilver">{link.sub}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-mahindraRed shrink-0" />
                  </NavLink>
                ))}
              </div>
            </div>

            {/* Bottom Audio Toggle & Direct Showroom Info */}
            <div className="pt-6 mt-6 border-t border-white/10 space-y-3">
              <button
                type="button"
                onClick={onToggleSound}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-charcoal border border-white/12 text-xs text-white"
              >
                <span className="flex items-center gap-2">
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4 text-mahindraRed" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-metallicSilver" />
                  )}
                  <span>Interactive Audio Feedback</span>
                </span>
                <span className="font-mono text-mahindraRed">{soundEnabled ? 'ON' : 'OFF'}</span>
              </button>

              <div className="rounded-xl bg-charcoal/70 border border-white/10 p-3.5 text-xs text-metallicSilver space-y-1.5">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-mahindraRed shrink-0 mt-0.5" />
                  <span>{BUSINESS_INFO.address.fullSingleLine}</span>
                </div>
                <a
                  href={BUSINESS_INFO.contact.telHref}
                  className="flex items-center gap-2 text-white font-semibold hover:text-mahindraRed transition-colors"
                >
                  <Phone className="w-4 h-4 text-mahindraRed" />
                  <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
