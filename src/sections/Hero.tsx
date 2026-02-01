import { useEffect, useRef } from 'react';
import { Calendar, Phone, MessageCircle } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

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

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current || !imageRef.current) return;
      const scrollY = window.scrollY;
      const parallaxValue = scrollY * 0.3;
      
      contentRef.current.style.transform = `translateY(${parallaxValue * 0.5}px)`;
      imageRef.current.style.transform = `translateY(${-parallaxValue * 0.3}px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-cream via-cream-light to-white"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="section-container h-full">
        <div className="section-inner min-h-screen flex items-center">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full pt-24 pb-12 lg:pt-0 lg:pb-0">
            {/* Content */}
            <div ref={contentRef} className="order-2 lg:order-1 z-10">
              {/* Tagline */}
              <div
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out"
                style={{ transitionDelay: '200ms' }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full mb-6">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  Orthopedic Care You Can Trust
                </span>
              </div>

              {/* Headline */}
              <h1 className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mb-4"
                style={{ transitionDelay: '300ms' }}
              >
                <span className="block text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-primary leading-tight">
                  Dr. Rasheed Ahmed
                </span>
                <span className="block text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-primary/80 mt-2">
                  Bhatti
                </span>
              </h1>

              {/* Title Badge */}
              <div
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mb-6"
                style={{ transitionDelay: '400ms' }}
              >
                <span className="inline-block px-4 py-2 bg-secondary/20 text-secondary-dark text-lg font-medium rounded-lg">
                  Orthopedic Surgeon
                </span>
              </div>

              {/* Description */}
              <p
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out text-gray-600 text-lg leading-relaxed max-w-lg mb-8"
                style={{ transitionDelay: '500ms' }}
              >
                Providing compassionate, patient-centered orthopedic care in Hyderabad, Sindh. 
                From joint pain to fracture recovery, we're here to help you move better.
              </p>

              {/* CTA Buttons */}
              <div
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out flex flex-wrap gap-4"
                style={{ transitionDelay: '600ms' }}
              >
                <a
                  href="#appointment"
                  className="btn-primary text-base"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <Calendar className="w-5 h-5" />
                  Request Appointment
                </a>
                <a
                  href="https://wa.me/923023090042"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-base"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </div>

              {/* Quick Contact */}
              <div
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mt-8 pt-6 border-t border-primary/10"
                style={{ transitionDelay: '700ms' }}
              >
                <a
                  href="tel:+923023090042"
                  className="inline-flex items-center gap-3 text-primary hover:text-primary-dark transition-colors"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Call for immediate assistance</p>
                    <p className="text-lg font-semibold">+92 302 309 0042</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Image */}
            <div ref={imageRef} className="order-1 lg:order-2 relative z-10">
              <div
                className="animate-on-scroll opacity-0 translate-x-12 transition-all duration-1000 ease-out relative"
                style={{ transitionDelay: '200ms' }}
              >
                {/* Image Container */}
                <div className="relative mx-auto max-w-md lg:max-w-lg">
                  {/* Decorative Frame */}
                  <div className="absolute -inset-4 bg-gradient-to-br from-secondary/30 to-primary/20 rounded-3xl transform rotate-3" />
                  <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-secondary/20 rounded-3xl transform -rotate-2" />
                  
                  {/* Main Image */}
                  <div className="relative rounded-2xl overflow-hidden shadow-elevated animate-breathe">
                    <img
                      src="/doctor-portrait.jpg"
                      alt="Dr. Rasheed Ahmed Bhatti - Orthopedic Surgeon"
                      className="w-full h-auto object-cover"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                  </div>

                  {/* Floating Badge */}
                  <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-card p-4 animate-float">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">15+</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">Years of</p>
                        <p className="text-sm text-gray-600">Experience</p>
                      </div>
                    </div>
                  </div>

                  {/* Second Floating Badge */}
                  <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-card p-3 animate-float animation-delay-300">
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-4 h-4 text-secondary fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm font-semibold text-gray-800">4.9</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS for animation visibility */}
      <style>{`
        .animate-visible {
          opacity: 1 !important;
          transform: translateY(0) translateX(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Hero;
