const groups = [
  {
    title: 'Included when you publish',
    items: ['Showing your work in the journal', 'Featuring it on the home page', 'Sharing it to promote the journal, with your name'],
  },
  {
    title: 'Only with your permission',
    items: ['Printed books or exhibitions', 'Commercial or sponsored use', 'Passing your work to another party'],
  },
];

export default function RightsSection() {
  return (
    <section id="rights" className="px-6 sm:px-12 lg:px-32 py-28">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-serif text-5xl sm:text-7xl">Rights</h2>
        <div className="grid md:grid-cols-2 gap-10 mt-6">
          <p className="font-serif text-2xl sm:text-3xl">
            Who owns the work, <em className="text-[#8F725A]">plainly.</em>
          </p>
          <p className="text-sm leading-7">
            Copyright stays with you. By submitting, you allow Sasana Rupa to publish your work in the journal, always with your name.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-24 mt-16 items-start">
          {groups.map((group, i) => (
                        <details key={group.title} className="group border-y border-current/30">
              <summary className="flex justify-between items-center gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="font-serif text-2xl">{group.title}</h3>
                <span className="shrink-0 w-8 h-8 rounded-full border border-current/50 flex items-center justify-center text-lg">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <ul className="text-sm">
                {group.items.map((item) => (
                  <li key={item} className="py-3 border-t border-current/20">{item}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <p className="mt-10 text-sm">
          Only submit work you made yourself or have permission to share. Credit anyone else involved.
        </p>
      </div>
    </section>
  );
}