import Link from 'next/link';

const plans = [
  {
    name: 'Citizen',
    text: 'For students and anyone who wants to share their first work.',
    items: ['Submit designs and photographs', 'Curator review before publishing', 'Basic contributor profile', 'Your name on every work'],
    price: 'Free',
    note: 'no payment needed',
  },
  {
    name: 'Creator',
    text: 'For creators who want to grow their portfolio.',
    items: ['Everything in Citizen', 'Full portfolio with a larger gallery', 'Written portfolio review from a curator', 'Contact links and PDF portfolio'],
    price: 'Rp29.000',
    note: 'per month',
  },
  {
    name: 'Studio',
    text: 'For studios, communities and student groups.',
    items: ['Several member accounts', 'A shared studio page', 'Work presented as a team'],
    price: 'Rp99.000',
    note: 'per month',
  },
];

const notes = [
  'Paid plans are not available yet, so no payment is collected.',
  'Prices are in Indonesian rupiah and may change before launch.',
  'Every submission goes through the same curator review, whatever the plan.',
  'Copyright in your work stays with you.',
  'Reading the journal is always free.',
];

export default function PricingPage() {
  return (
    <div className="bg-[#FBFAF6] text-[#161514] px-6 sm:px-12 py-16">
      <div className="max-w-[1100px] mx-auto">
        <h1 className="font-serif text-5xl sm:text-7xl mt-4">Pricing</h1>

        <div className="grid md:grid-cols-3 gap-8 mt-8 leading-7">
          <p className="font-serif text-xl">
            Sharing your work is free, <em className="text-[#8F725A]">extra services are optional.</em>
          </p>
          <p className="text-sm text-[#5C5852]">
            Start on the free plan and submit whenever you are ready. Paid plans add room for a fuller portfolio or a shared studio page.
          </p>
          <p className="text-sm text-[#5C5852]">
            Payment never decides what gets published or featured. Curators choose based on the work and the story behind it.
          </p>
        </div>

        <div className="grid md:grid-cols-3 mt-14 border-t border-l border-[#E2DFD6]">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col p-8 border-r border-b border-[#E2DFD6] ${plan.name === 'Creator' ? 'bg-[#F3F1E9]' : ''}`}
            >
              <h2 className="font-serif text-3xl">{plan.name}</h2>
              <p className="mt-3 text-sm leading-6 text-[#5C5852]">{plan.text}</p>
              <ul className="mt-6 text-sm text-[#5C5852]">
                {plan.items.map((item) => (
                  <li key={item} className="py-3 border-b border-[#E2DFD6]">{item}</li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <p className="font-serif italic text-3xl text-[#8F725A]">{plan.price}</p>
                <p className="mt-1 text-xs text-[#7A766F]">{plan.note}</p>
                {plan.price === 'Free' ? (
                  <Link href="/register" className="inline-block mt-6 border border-[#161514] px-6 py-3 text-sm hover:bg-[#161514] hover:text-white transition-colors">
                    Join for free
                  </Link>
                ) : (
                  <span className="inline-block mt-6 border border-[#C9C5BA] px-6 py-3 text-sm text-[#7A766F]">
                    Coming soon
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#F3F1E9] border border-[#E2DFD6] p-8 mt-10">
          <h2 className="font-serif text-2xl">Notes and conditions</h2>
          <ul className="mt-4 list-disc pl-5 space-y-3 text-sm text-[#5C5852]">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}