import { motion } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Mail, MessageSquare, Send, User } from 'lucide-react';
import { useState } from 'react';

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Form data:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold text-highlight uppercase tracking-[0.3em] mb-4">Communication</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8 text-text-primary">Initialize Link</h3>
            <p className="text-text-secondary text-lg mb-12 max-w-md">
              Ready to integrate advanced intelligence into your next project? 
              Establish a secure communication channel below.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center shadow-sm border-white/10">
                  <Mail size={20} className="text-highlight" />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">Secure Mail</p>
                  <p className="font-medium text-text-primary">node@ai-portfolio.tech</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center shadow-sm border-white/10">
                  <MessageSquare size={20} className="text-highlight" />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-secondary uppercase tracking-wider">Neural Socials</p>
                  <p className="font-medium text-text-primary">@ai_architect</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[2.5rem] border-white/10 shadow-2xl"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2 ml-1 text-text-primary">Identity</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
                  <input
                    {...register('name', { required: 'Identity is required' })}
                    placeholder="Full Name"
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-highlight outline-none transition-all text-text-primary"
                  />
                </div>
                {errors.name && <p className="text-highlight text-xs mt-1 ml-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 ml-1 text-text-primary">Protocol Address</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
                  <input
                    {...register('email', { 
                      required: 'Protocol address is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid protocol' }
                    })}
                    placeholder="mail@domain.com"
                    className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-highlight outline-none transition-all text-text-primary"
                  />
                </div>
                {errors.email && <p className="text-highlight text-xs mt-1 ml-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold mb-2 ml-1 text-text-primary">Data Payload</label>
                <textarea
                  {...register('message', { required: 'Payload is required' })}
                  placeholder="Describe your project requirements..."
                  rows={4}
                  className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-highlight outline-none transition-all resize-none text-text-primary"
                />
                {errors.message && <p className="text-highlight text-xs mt-1 ml-1">{errors.message.message}</p>}
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className="btn-primary w-full py-4 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : isSuccess ? (
                  'Transmission Complete'
                ) : (
                  <>Transmit Data <Send size={18} /></>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

