import { motion } from 'motion/react';

const experiences = [
  {
    company: 'TechFlow Solutions',
    role: 'Senior Full Stack Developer',
    period: '2022 - Present',
    description: 'Leading the development of scalable enterprise applications and mentoring junior developers.',
  },
  {
    company: 'Creative Studio',
    role: 'Frontend Engineer',
    period: '2020 - 2022',
    description: 'Specialized in creating highly interactive user interfaces and design systems.',
  },
  {
    company: 'Startup Hub',
    role: 'Web Developer',
    period: '2018 - 2020',
    description: 'Built and maintained multiple client projects from scratch using modern web technologies.',
  },
  {
    company: 'Global Innovations',
    role: 'UI Designer',
    period: '2017 - 2018',
    description: 'Focused on creating user-centric designs and prototypes for mobile and web platforms.',
  },
  {
    company: 'Freelance Developer',
    role: 'Web Specialist',
    period: '2016 - 2017',
    description: 'Delivered custom web solutions for small businesses and startups globally.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-highlight uppercase tracking-[0.3em] mb-4">Chronology</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary">Operational History</h3>
        </div>

        <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-highlight/20 before:to-transparent">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              {/* Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-highlight/30 bg-primary text-highlight shadow-[0_0_15px_rgba(34,211,238,0.3)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
              </div>
              
              {/* Content */}
              <motion.div 
                whileHover={{ scale: 1.05, borderColor: 'rgba(34,211,238,0.3)' }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-3xl border border-white/5 glass hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all cursor-default"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-lg text-text-primary">{exp.company}</h4>
                  <span className="text-xs font-bold text-highlight bg-highlight/10 px-2 py-1 rounded-full border border-highlight/20">
                    {exp.period}
                  </span>
                </div>
                <div className="text-sm font-medium text-accent mb-3">{exp.role}</div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

