import React from 'react';
import { getMediaUrl } from '@/lib/strapi/client';

interface TeamSectionProps {
  data?: {
    heading?: string;
    description?: string;
    isHindi?: boolean;
    members?: Array<{
      id?: number;
      name?: string;
      role?: string;
      description?: string;
      bio?: string;
      image?: any;
      linkedinUrl?: string;
    }>;
  };
}

// Helper function to extract initials from a name
const getInitials = (name?: string) => {
  if (!name) return 'LE';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

// Role-specific fallback bios so no two leadership cards share an identical one-liner
function getIndividualBio(
  member: { name?: string; role?: string; description?: string; bio?: string },
  index: number,
  isHindi?: boolean
): string {
  const custom = (member.bio || member.description || '').trim();
  if (custom && !custom.includes('Passionate about creating amazing live streaming experiences')) {
    return custom;
  }
  const roleLower = (member.role || '').toLowerCase();
  if (isHindi) {
    if (roleLower.includes('ceo') || roleLower.includes('founder') || roleLower.includes('मुख्य कार्यकारी')) {
      return 'भारत, दक्षिण-पूर्व एशिया और मध्य पूर्व में Livengage के क्रिएटर-प्रथम दृष्टिकोण, एजेंसी संचालन और अंतरराष्ट्रीय विस्तार का नेतृत्व करते हैं।';
    }
    if (roleLower.includes('tech') || roleLower.includes('talent') || roleLower.includes('टैलेंट')) {
      return '6,500+ सक्रिय ब्रॉडकास्टर्स के लिए क्रिएटर ऑनबोर्डिंग सिस्टम, होस्ट वेरिफिकेशन प्रक्रिया और प्रदर्शन विश्लेषण की देखरेख करते हैं।';
    }
    if (roleLower.includes('operations') || roleLower.includes('partnership') || roleLower.includes('पार्टनरशिप')) {
      return 'Chill Chat, Vone App, Niki Live और Bigo Live पर दैनिक एजेंसी संचालन, 24/7 होस्ट सहायता और प्लेटफॉर्म समन्वय संभालते हैं।';
    }
    if (roleLower.includes('strategy') || roleLower.includes('coo') || roleLower.includes('operating') || roleLower.includes('संचालन')) {
      return 'UPI, भारतीय बैंक ट्रांसफर और वैश्विक वॉलेट के लिए होस्ट रिटेंशन गाइड, सब-एजेंसी कमीशन संरचना और पेआउट अनुपालन तैयार करते हैं।';
    }
    const hiDefaults = [
      'वैश्विक लाइव स्ट्रीमिंग बाजारों में Livengage की रणनीतिक दिशा और क्रिएटर कल्याण मानकों का नेतृत्व करते हैं।',
      'होस्ट खोज, ऑनबोर्डिंग मार्गदर्शन और मल्टी-प्लेटफॉर्म क्रिएटर विकास कार्यक्रमों का प्रबंधन करते हैं।',
      'पार्टनर प्लेटफॉर्म संचालन, KYC वेरिफिकेशन सहायता और साप्ताहिक पेआउट मार्गदर्शन में समन्वय करते हैं।',
      'सब-एजेंसी लीडर्स को ट्रेनिंग गाइड, अनुपालन समीक्षा और ग्रोथ एनालिटिक्स में सहायता देते हैं।',
    ];
    return hiDefaults[index % hiDefaults.length];
  }
  if (roleLower.includes('ceo') || roleLower.includes('founder')) {
    return 'Leads Livengage’s creator-first vision, long-term agency governance, and international expansion across India, Southeast Asia, and the Middle East.';
  }
  if (roleLower.includes('tech') || roleLower.includes('talent')) {
    return 'Oversees creator onboarding systems, host verification workflows, and performance analytics tools supporting 6,500+ active broadcasters.';
  }
  if (roleLower.includes('operations') || roleLower.includes('partnership')) {
    return 'Directs day-to-day agency operations, 24/7 host support desks, and platform coordination across Chill Chat, Vone App, Niki Live, and Bigo Live.';
  }
  if (roleLower.includes('strategy') || roleLower.includes('coo') || roleLower.includes('operating')) {
    return 'Designs host retention playbooks, sub-agency commission structures, and regional payout compliance for UPI, Indian bank transfers, and global wallets.';
  }
  const roleDefaults = [
    'Leads Livengage’s strategic direction and creator welfare standards across global live streaming markets.',
    'Manages host scouting, onboarding mentorship, and multi-platform creator development programs.',
    'Coordinates partner platform operations, KYC verification assistance, and weekly settlement guidance.',
    'Supports sub-agency leaders with training playbooks, compliance reviews, and growth analytics.',
  ];
  return roleDefaults[index % roleDefaults.length];
}

export function TeamSection({ data }: TeamSectionProps) {
  if (!data) return null;

  const normalized = {
    ...data,
    members: ((data as any)?.Members || data?.members) as NonNullable<TeamSectionProps['data']>['members'],
  };

  if (!normalized.members || normalized.members.length === 0) return null;

  const { heading, description, members, isHindi } = normalized;
  
  return (
    <section id="team" className="py-[120px] bg-[#F4F6FF] dark:bg-transparent relative transform-gpu overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] dark:opacity-[0.1] mix-blend-overlay"></div>
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-primary-container/30 dark:bg-primary/15 rounded-full blur-[150px] pointer-events-none kinetic-shape"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-secondary-container/30 dark:bg-secondary-container/15 rounded-full blur-[150px] pointer-events-none kinetic-shape" style={{ animationDelay: '1s' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-highest dark:bg-white/5 border border-outline-variant/20 dark:border-white/10 shadow-sm mb-6">
            <span className="font-label-sm md:text-[12px] font-bold uppercase tracking-widest text-primary dark:text-on-surface-variant">
              {isHindi ? 'नेतृत्व' : 'Leadership'}
            </span>
          </div>
          {heading && (
            <h2 className="font-display-md text-4xl md:text-5xl font-black text-on-surface dark:text-white mb-6 tracking-tight drop-shadow-sm">
              {heading}
            </h2>
          )}
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary-container mx-auto rounded-full shadow-sm mb-8"></div>
          {description && (
            <p className="font-body-lg text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>
          )}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
          {members.map((member, i) => {
            const rawImageUrl = member.image?.url || member.image?.data?.attributes?.url;
            const photoUrl = rawImageUrl ? (getMediaUrl(rawImageUrl) as string) : null;
            const individualBio = getIndividualBio(member, i, isHindi);

            return (
              <div key={member.id || i} className="group [perspective:1000px]">
                {/* Inner container: Stacked on mobile, 3D flip on desktop */}
                <div className="relative w-full flex flex-col md:block md:h-[420px] transition-transform duration-700 [transform-style:preserve-3d] md:group-hover:[transform:rotateY(180deg)]">
                  
                  {/* FRONT FACE */}
                  <div className="glass-card p-8 bg-white/60 dark:bg-white/5 border border-outline-variant/20 dark:border-white/10 rounded-3xl md:absolute md:inset-0 md:[backface-visibility:hidden] flex flex-col items-center justify-center text-center shadow-lg">
                    {/* Team Member Photo (falls back to initials only if no image exists) */}
                    {photoUrl ? (
                      <div className="w-28 h-28 rounded-full overflow-hidden mb-5 shadow-md ring-4 ring-white dark:ring-white/10 group-hover:scale-105 transition-transform duration-500">
                        <img
                          src={photoUrl}
                          alt={`${member.name || 'Livengage Leader'} — ${member.role || 'Leadership Team'} at Livengage`}
                          width={112}
                          height={112}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-6 text-primary dark:text-primary-container font-display-md text-3xl font-black shadow-inner ring-4 ring-white dark:ring-white/5 group-hover:scale-110 transition-transform duration-500">
                        {getInitials(member.name)}
                      </div>
                    )}
                    
                    {member.name && (
                      <h3 className="font-display-sm text-2xl font-bold text-on-surface dark:text-white mb-1">{member.name}</h3>
                    )}
                    {member.role && (
                      <p className="font-label-md text-xs font-bold text-primary dark:text-[#FF5E89] uppercase tracking-widest mt-1 mb-3">{member.role}</p>
                    )}
                    <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                      {individualBio}
                    </p>
                  </div>

                  {/* BACK FACE */}
                  <div className="mt-4 md:mt-0 glass-card p-8 bg-primary/5 dark:bg-white/5 border border-primary/20 dark:border-white/10 rounded-3xl md:absolute md:inset-0 md:[backface-visibility:hidden] md:[transform:rotateY(180deg)] flex flex-col items-center justify-center text-center shadow-lg">
                    <p className="font-display-sm text-lg font-bold text-on-surface dark:text-white mb-1 hidden md:block">{member.name}</p>
                    {member.role && (
                      <p className="text-xs font-bold uppercase tracking-wider text-primary mb-4 hidden md:block">{member.role}</p>
                    )}
                    <p className="font-body-md text-sm text-on-surface-variant dark:text-white/80 leading-relaxed">
                      {individualBio}
                    </p>
                    {member.linkedinUrl && (
                      <a href={member.linkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-6 font-label-sm text-sm font-semibold text-primary hover:text-primary-dark transition-colors flex items-center gap-1 bg-primary/10 px-4 py-2 rounded-full">
                        {isHindi ? 'LinkedIn प्रोफ़ाइल' : 'LinkedIn Profile'}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
