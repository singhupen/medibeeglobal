'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import CrossIcon from '@/components/CrossIcon';
import { useCaseModal } from '@/context/case-modal-context';
import { foundersData, founderPageContent, type Founder } from '@/data/founder';

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'MB';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

function buildWhatsappUrl(phone: string, founderName: string): string {
  const digits = phone.replace(/[^0-9]/g, '');
  const text = encodeURIComponent(`Hello, I would like to connect with ${founderName} at Medibeeglobal.`);
  return `https://wa.me/${digits}?text=${text}`;
}

function FounderPortrait({
  founder,
  compact = false,
}: {
  founder: Founder;
  compact?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(founder.image && !imgFailed);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 ${
        compact ? 'h-72 sm:h-80' : 'aspect-[4/5] w-full rounded-2xl'
      }`}
    >
      {showImage && founder.image ? (
        <Image
          src={founder.image}
          alt={`${founder.name} — ${founder.role}`}
          fill
          unoptimized
          onError={() => setImgFailed(true)}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center relative">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-accent-400/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-primary-400/15 blur-2xl pointer-events-none" />

          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/10 border-2 border-accent-400/40 flex items-center justify-center shadow-lg mb-4 backdrop-blur-sm">
            {founder.name ? (
              <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-wider">
                {getInitials(founder.name)}
              </span>
            ) : (
              <User className="w-12 h-12 text-white/60" />
            )}
          </div>
          <p className="text-xs uppercase tracking-widest text-accent-400 font-bold">
            Medibeeglobal Leadership
          </p>
          <p className="text-sm text-white/75 font-medium mt-1 max-w-[220px] line-clamp-2">
            {founder.name}
          </p>
        </div>
      )}

      {/* Subtle bottom gradient for badge legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-950/75 via-transparent to-transparent pointer-events-none" />

      {founder.badge && (
        <span className="absolute top-4 left-4 bg-accent-400 text-primary-950 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm z-10 inline-flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          {founder.badge}
        </span>
      )}

      {compact && (
        <div className="absolute bottom-4 left-4 right-4 text-white z-10">
          <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">{founder.name}</h3>
          <p className="text-xs sm:text-sm text-accent-300 font-semibold mt-0.5 line-clamp-1">
            {founder.role}
          </p>
        </div>
      )}
    </div>
  );
}

function FounderContactBlock({
  founder,
  compact = false,
}: {
  founder: Founder;
  compact?: boolean;
}) {
  const { contact, socials } = founder;
  const hasContact = Boolean(
    contact && (contact.phone || contact.whatsapp || contact.email || contact.telegram || contact.location)
  );
  const hasSocials = Boolean(
    socials && (socials.linkedin || socials.facebook || socials.instagram || socials.twitter || socials.website)
  );

  if (!hasContact && !hasSocials) return null;

  return (
    <div
      className={`rounded-2xl border border-gray-100 bg-gray-50/80 ${
        compact ? 'p-4 space-y-3' : 'p-5 sm:p-6 space-y-4'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
          Direct Contact
        </span>
        {contact?.whatsapp && (
          <a
            href={buildWhatsappUrl(contact.whatsapp, founder.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors shadow-xs"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        )}
      </div>

      {hasContact && (
        <div className="space-y-2.5 text-sm">
          {contact?.phone && (
            <a
              href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center gap-2.5 text-gray-700 hover:text-primary-600 transition-colors group/link"
            >
              <span className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0 group-hover/link:bg-primary-100 transition-colors">
                <Phone className="w-4 h-4" />
              </span>
              <span className="font-semibold tracking-wide truncate">{contact.phone}</span>
            </a>
          )}

          {contact?.email && (
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2.5 text-gray-700 hover:text-primary-600 transition-colors group/link"
            >
              <span className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0 group-hover/link:bg-primary-100 transition-colors">
                <Mail className="w-4 h-4" />
              </span>
              <span className="font-medium truncate">{contact.email}</span>
            </a>
          )}

          {contact?.telegram && (
            <a
              href={
                contact.telegram.startsWith('http')
                  ? contact.telegram
                  : `https://t.me/${contact.telegram.replace(/^@/, '')}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-gray-700 hover:text-primary-600 transition-colors group/link"
            >
              <span className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0 group-hover/link:bg-sky-100 transition-colors">
                <Send className="w-4 h-4" />
              </span>
              <span className="font-medium truncate">{contact.telegram}</span>
            </a>
          )}

          {contact?.location && (
            <div className="flex items-start gap-2.5 text-gray-600">
              <span className="w-8 h-8 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <span className="text-xs sm:text-sm leading-snug pt-1.5">{contact.location}</span>
            </div>
          )}
        </div>
      )}

      {hasSocials && (
        <div className="pt-3 border-t border-gray-200/70 flex flex-wrap items-center gap-2">
          {socials?.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-primary-300 hover:text-primary-600 text-xs font-semibold text-gray-700 transition-colors"
            >
              LinkedIn
            </a>
          )}
          {socials?.facebook && (
            <a
              href={socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-primary-300 hover:text-primary-600 text-xs font-semibold text-gray-700 transition-colors"
            >
              Facebook
            </a>
          )}
          {socials?.instagram && (
            <a
              href={socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-primary-300 hover:text-primary-600 text-xs font-semibold text-gray-700 transition-colors"
            >
              Instagram
            </a>
          )}
          {socials?.twitter && (
            <a
              href={socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-primary-300 hover:text-primary-600 text-xs font-semibold text-gray-700 transition-colors"
            >
              X / Twitter
            </a>
          )}
          {socials?.website && (
            <a
              href={socials.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-primary-300 hover:text-primary-600 text-xs font-semibold text-gray-700 transition-colors"
            >
              <Globe2 className="w-3.5 h-3.5" />
              Website
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function SingleFounderSpotlight({
  founder,
  onOpenModal,
}: {
  founder: Founder;
  onOpenModal: () => void;
}) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-3xl border border-gray-100 shadow-card overflow-hidden p-6 sm:p-8 lg:p-10 group">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Portrait + Direct Contact */}
          <div className="lg:col-span-5 space-y-5">
            <FounderPortrait founder={founder} />
            <FounderContactBlock founder={founder} />
          </div>

          {/* Right Column: Full Story, Quote, Credentials & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              {founder.tagline && (
                <div className="inline-flex items-center gap-1.5 bg-primary-50 text-primary-700 border border-primary-100 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-primary-500" />
                  {founder.tagline}
                </div>
              )}

              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {founder.name}
              </h2>
              <p className="text-base sm:text-lg font-semibold text-primary-600 mt-1">
                {founder.role}
              </p>

              {/* Editorial Quote */}
              {founder.quote && (
                <blockquote className="mt-6 border-l-4 border-accent-400 bg-accent-50/50 rounded-r-2xl p-5 relative">
                  <Quote className="w-6 h-6 text-accent-500/40 mb-2" />
                  <p className="text-gray-800 font-medium italic leading-relaxed text-base">
                    &ldquo;{founder.quote}&rdquo;
                  </p>
                </blockquote>
              )}

              {/* Biography Paragraphs */}
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed text-sm sm:text-base">
                <p className="font-medium text-gray-700">{founder.shortBio}</p>
                {founder.fullBio?.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Credentials Summary Grid */}
            {(founder.experience || founder.education || (founder.languages && founder.languages.length > 0)) && (
              <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                {founder.experience && (
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                    <Briefcase className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider font-bold text-gray-400">
                        Experience
                      </span>
                      <span className="text-sm font-semibold text-gray-800">{founder.experience}</span>
                    </div>
                  </div>
                )}

                {founder.education && (
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                    <GraduationCap className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider font-bold text-gray-400">
                        Background
                      </span>
                      <span className="text-sm font-semibold text-gray-800">{founder.education}</span>
                    </div>
                  </div>
                )}

                {founder.languages && founder.languages.length > 0 && (
                  <div className="sm:col-span-2 flex items-center gap-3 p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                    <Languages className="w-5 h-5 text-accent-600 flex-shrink-0" />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-gray-400 mr-1">
                        Languages:
                      </span>
                      {founder.languages.map((lang) => (
                        <span
                          key={lang}
                          className="text-xs font-semibold bg-white border border-gray-200 text-gray-700 px-2.5 py-0.5 rounded-full"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Expertise Tags */}
            {founder.expertise && founder.expertise.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                  Core Focus Areas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {founder.expertise.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-primary-50 text-primary-700 border border-primary-100 px-3 py-1.5 rounded-full"
                    >
                      <Award className="w-3.5 h-3.5 text-primary-500" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Key Milestones / Achievements */}
            {founder.achievements && founder.achievements.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Key Leadership Milestones
                </h3>
                <ul className="space-y-2">
                  {founder.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA Row */}
            <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenModal}
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold px-6 py-3.5 rounded-full transition-all hover:shadow-lg cursor-pointer text-sm"
              >
                <span>Submit a Medical Case</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold px-6 py-3.5 rounded-full transition-colors text-sm"
              >
                <span>Contact Our Office</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MultiFounderCard({
  founder,
  onOpenModal,
}: {
  founder: Founder;
  onOpenModal: () => void;
}) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-soft hover:shadow-card hover:border-primary-200 transition-all flex flex-col group">
      <FounderPortrait founder={founder} compact />

      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-4">
          {founder.tagline && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              {founder.tagline}
            </span>
          )}

          {founder.quote && (
            <blockquote className="border-l-4 border-accent-400 bg-accent-50/40 rounded-r-xl px-4 py-3 text-xs sm:text-sm italic text-gray-700 leading-relaxed">
              &ldquo;{founder.quote}&rdquo;
            </blockquote>
          )}

          <div className="space-y-2.5 text-sm text-gray-600 leading-relaxed">
            <p className="font-medium text-gray-700">{founder.shortBio}</p>
            {founder.fullBio?.map((paragraph, idx) => (
              <p key={idx} className="text-xs sm:text-sm">
                {paragraph}
              </p>
            ))}
          </div>

          {(founder.experience || founder.education) && (
            <div className="space-y-2 pt-3 border-t border-gray-100 text-xs">
              {founder.experience && (
                <div className="flex items-start gap-2 text-gray-700">
                  <Briefcase className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                  <span className="font-semibold">{founder.experience}</span>
                </div>
              )}
              {founder.education && (
                <div className="flex items-start gap-2 text-gray-600">
                  <GraduationCap className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />
                  <span>{founder.education}</span>
                </div>
              )}
            </div>
          )}

          {founder.languages && founder.languages.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {founder.languages.map((lang) => (
                <span
                  key={lang}
                  className="text-[11px] font-semibold bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full"
                >
                  {lang}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4 pt-2">
          <FounderContactBlock founder={founder} compact />

          <button
            onClick={onOpenModal}
            className="w-full inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold px-5 py-3 rounded-xl transition-all text-sm cursor-pointer"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AboutFounderPage() {
  const { openCaseModal } = useCaseModal();
  const isSingleFounder = foundersData.length === 1;
  const gridColsClass =
    foundersData.length === 2
      ? 'max-w-5xl mx-auto grid md:grid-cols-2 gap-8'
      : 'grid md:grid-cols-2 lg:grid-cols-3 gap-8';

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50/50">
      {/* Hero Header */}
      <section className="bg-primary-500 text-white pt-12 pb-14 lg:pt-16 lg:pb-18 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-400/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-5">
            <CrossIcon size={16} />
            <span className="text-white/90 text-sm font-medium">{founderPageContent.badgeLabel}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold mt-2 mb-5 leading-tight tracking-tight">
            {founderPageContent.heading}{' '}
            <span className="text-accent-400">{founderPageContent.headingHighlight}</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            {founderPageContent.subtitle}
          </p>
        </div>
      </section>

      {/* Dynamic Founder(s) Section */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {foundersData.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 max-w-xl mx-auto shadow-soft">
              <HeartHandshake className="w-12 h-12 text-primary-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Leadership Information Coming Soon</h2>
              <p className="text-sm text-gray-500 mb-6">
                Our team is available 24/7 to help coordinate your medical journey from Cambodia to India.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-bold px-6 py-3 rounded-full text-sm transition-colors"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : isSingleFounder ? (
            <SingleFounderSpotlight founder={foundersData[0]} onOpenModal={openCaseModal} />
          ) : (
            <div className={gridColsClass}>
              {foundersData.map((founder) => (
                <MultiFounderCard key={founder.id} founder={founder} onOpenModal={openCaseModal} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Founding Principles */}
      {founderPageContent.pillars.length > 0 && (
        <section className="py-12 lg:py-16 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-accent-600 font-bold text-xs sm:text-sm uppercase tracking-wider">
                Guiding Ethos
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
                {founderPageContent.pillarsHeading}
              </h2>
              <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
                {founderPageContent.pillarsSubheading}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {founderPageContent.pillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="bg-gray-50/70 rounded-2xl p-7 border border-gray-100 hover:border-primary-200 hover:bg-white hover:shadow-soft transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-500 text-white font-extrabold text-sm flex items-center justify-center mb-4">
                    0{index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{pillar.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
