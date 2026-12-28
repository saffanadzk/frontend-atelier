import Link from 'next/link';

const plans = [
  { name: 'Citizen', price: 'Free', note: 'For anyone who wants to share', items: ['Submit designs and photographs', 'Curator review before publishing', 'Contributor profile', 'Your name on every work'] },
  { name: 'Creator', price: 'Rp29.000', note: 'Per month · coming soon', items: ['Everything in Citizen', 'Full portfolio page', 'Written portfolio review', 'Contact links on your profile'] },
  { name: 'Studio', price: 'Rp99.000', note: 'Per month · coming soon', items: ['For teams and student groups', 'Several member accounts', 'A shared studio page'] },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="px-6 sm:px-12 lg:px-32 py-28">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-serif text-5xl sm:text-7xl">Pricing</h2>
        <p className="font-serif text-2xl sm:text-3xl mt-8">
          Sharing your work is free.<br /><em className="text-[#8F725A]">Extra services are optional.</em>
        </p>
        <p className="mt-6 max-w-3xl leading-8 text-sm">
          Payment never decides what gets published. Every submission goes through the same curator review.
        </p>

        {plans.map((plan, i) => (
          <div key={plan.name} className="grid md:grid-cols-3 gap-8 border-t border-[#ECE7DA]/30 mt-16 pt-12 pb-8 -mx-6 px-6 transition duration-300 hover:-translate-y-1 hover:bg-white/5 hover:shadow-2xl focus-within:bg-white/5">
            <div>
              <span className="text-xs uppercase tracking-[0.2em]">Plan 0{i + 1}</span>
              <h3 className="font-serif text-3xl mt-4">{plan.name}</h3>
              <Link href="/register" className="inline-block mt-10 font-serif italic">Join ↗</Link>
            </div>
            <div>
              <p className="font-serif text-5xl">{plan.price}</p>
              <p className="mt-3 text-sm">{plan.note}</p>
            </div>
            <ul className="space-y-3 text-sm">
              {plan.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
        <div className="border-t border-current/20 mt-16 pt-10">
          <p className="font-serif italic text-base leading-8 max-w-3xl">
            Students and first-time contributors can stay on the free Citizen plan for as long as they like. Paid plans are meant for those who want to grow their portfolio or present their work as a team. Choosing a plan never changes how a curator reviews your submission, and you can keep reading the journal without an account.
          </p>

          <div className="border border-current/30 mt-8 p-6 max-w-3xl">
            <p className="font-serif italic text-xs uppercase tracking-[0.3em] text-[#8F725A]">A note on pricing</p>
            <p className="mt-3 text-sm leading-7">
              Prices are shown in Indonesian rupiah, per month. Paid plans are not available yet, so no payment is collected. Prices and features may change before launch.
            </p>
          </div>
            <div className="flex justify-end mt-8">
                <Link href="/pricing" className="text-xs font-bold uppercase tracking-[0.15em]">
                    Full Pricing →
            </Link>
          </div>
        </div>
    </section>
  );
}