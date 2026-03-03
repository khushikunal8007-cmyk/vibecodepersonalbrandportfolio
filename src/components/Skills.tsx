import { motion } from 'motion/react';
import { Code2, Palette, Terminal, Globe, Cpu, Database } from 'lucide-react';

const skillCategories = [
  {
    title: 'Neural Architectures',
    icon: <Globe className="text-highlight" />,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux'],
  },
  {
    title: 'Data Intelligence',
    icon: <Database className="text-accent" />,
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL'],
  },
  {
    title: 'Cyber Systems',
    icon: <Terminal className="text-highlight" />,
    skills: ['Git', 'Docker', 'AWS', 'Vercel', 'CI/CD', 'Jest'],
  },
  {
    title: 'Visual Logic',
    icon: <Palette className="text-accent" />,
    skills: ['Figma', 'Adobe XD', 'UI/UX Principles', 'Prototyping', 'Branding'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-highlight uppercase tracking-[0.3em] mb-4">Core Competencies</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary">Technical Matrix</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, borderColor: 'rgba(34,211,238,0.3)' }}
              className="p-8 rounded-3xl border border-white/5 glass hover:shadow-[0_0_20px_rgba(34,211,238,0.05)] transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
                {category.icon}
              </div>
              <h4 className="text-xl font-bold mb-6 text-text-primary">{category.title}</h4>
              <ul className="space-y-3">
                {category.skills.map(skill => (
                  <li key={skill} className="flex items-center gap-2 text-text-secondary">
                    <div className="w-1.5 h-1.5 rounded-full bg-highlight shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

