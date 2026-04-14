import { motion } from "framer-motion";

const MEMBERS = [
  { name: "Fadel Al Jabi", role: "Founder", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80" },
  { name: "Majed Jouhary", role: "CEO", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80" },
  { name: "Lina Fraitekh", role: "Business Development", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" },
  { name: "Ameer Yaish", role: "Backend Team Lead", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80" },
  { name: "Tatiana Kovalenko", role: "Administration Manager", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80" },
  { name: "Nana Abu Ali", role: "Office Manager", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" },
] as const;

export function Team() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Our team</span>
          <h2 className="mt-6 text-4xl text-gfa-text sm:text-5xl">
            Leadership presented with the confidence customers expect.
          </h2>
          <p className="mt-5 text-lg leading-8 text-gfa-muted">
            Introducing the team in a more premium visual format makes the company feel more
            established, accessible, and trustworthy.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {MEMBERS.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.05 }}
              className="glass-card panel-border overflow-hidden"
            >
              <img src={member.image} alt={member.name} className="h-72 w-full object-cover" />
              <div className="p-6">
                <h3 className="text-2xl text-gfa-text">{member.name}</h3>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.24em] text-gfa-accent">
                  {member.role}
                </p>
                <p className="mt-4 leading-7 text-gfa-muted">
                  Helping shape Ghadeer Future Accelerators through leadership, delivery, and
                  operational excellence.
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
