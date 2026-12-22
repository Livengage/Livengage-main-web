import React from 'react';
import { ClipboardCheck, MessageCircle, KeyRound, Users, Wallet } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Apply',
    description: 'Short form bharein — sirf apna naam, WhatsApp number aur city daalein.',
    icon: ClipboardCheck,
  },
  {
    step: '02',
    title: 'WhatsApp Call',
    description: 'Hamari team 24 ghante mein WhatsApp par call karke guidance degi.',
    icon: MessageCircle,
  },
  {
    step: '03',
    title: 'Agency Code',
    description: 'Aapko official app agency code aur tracking dashboard milega.',
    icon: KeyRound,
  },
  {
    step: '04',
    title: 'Hosts Jodo',
    description: 'Hosts jodo aur unhe guide karo — hum training aur support denge.',
    icon: Users,
  },
  {
    step: '05',
    title: 'Weekly Payout',
    description: 'Apni team ke hosts ki kamai par har hafte UPI/Bank mein commission paayein.',
    icon: Wallet,
  },
];

export function HowItWorksSection({ isHindi = false }: { isHindi?: boolean }) {
  return (
    <section className="py-20 px-6 md:px-12 bg-surface dark:bg-[#0B0114]" id="how-it-works">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase font-bold text-primary dark:text-[#D2BBFF] tracking-widest px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 inline-block mb-3">
            5 Simple Steps
          </span>
          <h2 className="font-display-md text-3xl md:text-5xl font-black text-on-surface dark:text-white mb-4">
            {isHindi ? 'कैसे काम करता है (Kaise Kaam Karta Hai)' : 'Kaise Kaam Karta Hai'}
          </h2>
          <p className="text-base md:text-lg text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
            Free mein agency shuru karo — bina kisi fees ke 5 aasaan steps mein apni agency chalayein.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {STEPS.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.step}
                className="glass-card p-6 rounded-2xl border border-outline-variant/30 dark:border-white/15 flex flex-col gap-3 hover:border-primary/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl btn-gradient text-white font-black flex items-center justify-center text-sm shadow">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary dark:text-[#D2BBFF] flex items-center justify-center">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="font-bold text-lg text-on-surface dark:text-white mt-1">
                  {item.title}
                </h3>
                <p className="text-base text-on-surface-variant dark:text-[#E2E8F0] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
