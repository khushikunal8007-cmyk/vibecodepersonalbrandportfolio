import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at Innovate',
    content: 'Working with this developer was a game-changer for our product. The attention to detail and performance optimization is unmatched.',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager',
    content: 'A rare talent who understands both the technical and design aspects of building great software. Highly recommended!',
    avatar: 'https://i.pravatar.cc/150?u=michael',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Creative Director',
    content: 'The animations and smooth transitions they implemented made our brand feel premium and modern. Truly impressive work.',
    avatar: 'https://i.pravatar.cc/150?u=elena',
  },
  {
    name: 'David Park',
    role: 'CTO at CloudScale',
    content: 'Their ability to solve complex architectural problems while maintaining a clean codebase is exceptional. A true professional.',
    avatar: 'https://i.pravatar.cc/150?u=david',
  },
  {
    name: 'Jessica Wu',
    role: 'Founder of Bloom',
    content: 'From concept to launch, the communication was flawless. They delivered a high-converting landing page that exceeded our expectations.',
    avatar: 'https://i.pravatar.cc/150?u=jessica',
  },
  {
    name: 'Alex Thompson',
    role: 'UX Lead',
    content: 'The technical implementation of our design system was perfect. Pixel-perfect execution and great performance.',
    avatar: 'https://i.pravatar.cc/150?u=alex',
  },
  {
    name: 'Sophie Laurent',
    role: 'Marketing Manager',
    content: 'Highly creative and technically proficient. They helped us build a unique digital experience that our users love.',
    avatar: 'https://i.pravatar.cc/150?u=sophie',
  },
  {
    name: 'James Wilson',
    role: 'Tech Lead',
    content: 'One of the best developers I have worked with. Their code is clean, well-tested, and easy to maintain.',
    avatar: 'https://i.pravatar.cc/150?u=james',
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-highlight uppercase tracking-[0.3em] mb-4">User Feedback</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary">Network Validation</h3>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, borderColor: 'rgba(34,211,238,0.3)' }}
              className="break-inside-avoid p-8 rounded-3xl glass border-white/5 relative hover:shadow-[0_0_30px_rgba(34,211,238,0.05)] transition-all group"
            >
              <Quote className="absolute top-6 right-8 text-highlight/10 group-hover:text-highlight/20 transition-colors" size={48} />
              <p className="text-text-secondary mb-8 relative z-10 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-highlight/20 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm text-text-primary">{testimonial.name}</h4>
                  <p className="text-xs text-text-secondary">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

