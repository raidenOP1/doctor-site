import { useEffect, useRef } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-primary overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-dark" />
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/30 rounded-full" />
        <div className="absolute bottom-10 right-10 w-48 h-48 border border-white/20 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 border border-white/20 rounded-full" />
      </div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="section-inner">
          <div className="max-w-2xl mx-auto text-center">
            {/* Section Header */}
            <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mb-10">
              <h2 className="text-3xl lg:text-4xl font-display font-semibold text-white mb-4">
                Get in Touch
              </h2>
              <p className="text-white/80 text-lg">
                Have questions? We're here to help.
              </p>
            </div>

            {/* Contact Buttons */}
            <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
              style={{ transitionDelay: '200ms' }}
            >
              {/* Call Button */}
              <a
                href="tel:+923023090042"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-cream transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-gray-500">Call us at</p>
                  <p className="text-lg font-semibold">+92 302 309 0042</p>
                </div>
              </a>

              {/* WhatsApp Button */}
              <a
                href="https://wa.me/923023090042"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-whatsapp text-white font-semibold rounded-xl hover:bg-whatsapp/90 transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 group relative"
              >
                {/* Pulse Ring */}
                <span className="absolute inset-0 rounded-xl border-2 border-whatsapp animate-pulse-ring" />
                
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-white/80">Chat on</p>
                  <p className="text-lg font-semibold">WhatsApp</p>
                </div>
              </a>
            </div>

            {/* Emergency Note */}
            <div
              className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out"
              style={{ transitionDelay: '400ms' }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <svg className="w-4 h-4 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-sm text-white/80">
                  For emergencies, please call directly or visit the nearest hospital
                </p>
              </div>
            </div>

            {/* Multilingual Support */}
            <div
              className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mt-10 pt-10 border-t border-white/10"
              style={{ transitionDelay: '500ms' }}
            >
              <p className="text-white/60 text-sm mb-3">We also speak</p>
              <div className="flex items-center justify-center gap-4">
                <span className="px-3 py-1 bg-white/10 text-white/80 text-sm rounded-full">
                  English
                </span>
                <span className="px-3 py-1 bg-white/10 text-white/80 text-sm rounded-full">
                  اردو
                </span>
                <span className="px-3 py-1 bg-white/10 text-white/80 text-sm rounded-full">
                  سنڌي
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .animate-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Contact;
