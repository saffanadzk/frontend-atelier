const steps = [
  { no: 'i', tag: 'Join', title: 'Create your profile', text: 'Register and set up your contributor profile. Students, designers and photographers are all welcome.', foot: 'Free to join' },
  { no: 'ii', tag: 'Submit', title: 'Share your work', text: 'Send your design or photographs with the story behind them and where they come from.', foot: 'Original work only' },
  { no: 'iii', tag: 'Review', title: 'Curator review', text: 'A curator checks originality, credits and clarity. If something is missing, you get notes to revise it.', foot: 'Same review for everyone' },
  { no: 'iv', tag: 'Publish', title: 'Out in the journal', text: 'Approved work appears in the journal with your name on it, ready for readers to discover.', foot: 'Your name stays on it' },
];

export default function ProcessSection() {
  return (
    <section id="process" className="min-h-screen flex items-center px-6 sm:px-12 lg:px-32 py-24">
      <div className="max-w-[1200px] mx-auto w-full">
        <h2 className="font-serif text-5xl sm:text-7xl">Process</h2>
        <p className="font-serif text-2xl sm:text-3xl mt-6">
          From first draft to published, <em className="text-[#8F725A]">in four steps.</em>
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 mt-16">
          {steps.map((step) => (
            <div key={step.no} className="relative border-t border-current/30 pt-10">
              <span className="absolute -top-1 left-0 w-2 h-2 rounded-full border border-current" />
              <p className="font-serif italic text-4xl text-[#8F725A]">{step.no}</p>
              <p className="mt-6 text-[10px] uppercase tracking-[0.2em]">— {step.tag}</p>
              <h3 className="font-serif text-2xl mt-3">{step.title}</h3>
              <p className="mt-4 text-sm leading-7">{step.text}</p>
              <p className="mt-8 text-[10px] uppercase tracking-[0.2em]">{step.foot}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}