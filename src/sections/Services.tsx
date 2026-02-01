import { useEffect, useRef } from 'react';
import { Bone, Activity, Brain, HeartPulse, Stethoscope } from 'lucide-react';

const Services = () => {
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

  const services = [
    {
      icon: Activity,
      title: 'Joint Pain & Arthritis Treatment',
      description:
        'Expert diagnosis and management of joint conditions, from osteoarthritis to rheumatoid arthritis. We offer both conservative treatments and surgical options when needed.',
      color: 'from-primary/20 to-primary/5',
    },
    {
      icon: Bone,
      title: 'Bone Fracture Management',
      description:
        'From simple fractures to complex trauma, we provide comprehensive fracture care including casting, splinting, and surgical intervention when necessary.',
      color: 'from-secondary/20 to-secondary/5',
    },
    {
      icon: Brain,
      title: 'Back & Spine Pain',
      description:
        'Specialized care for back pain, herniated discs, and spinal conditions. Our approach focuses on relieving pain and restoring function.',
      color: 'from-primary/20 to-primary/5',
    },
    {
      icon: HeartPulse,
      title: 'Sports & Trauma Injuries',
      description:
        'Treatment for sports-related injuries including ligament tears, sprains, and overuse injuries. We help athletes return to their activities safely.',
      color: 'from-secondary/20 to-secondary/5',
    },
    {
      icon: Stethoscope,
      title: 'General Orthopedic Consultation',
      description:
        'Comprehensive evaluation of musculoskeletal concerns with personalized treatment plans and clear guidance on your orthopedic health.',
      color: 'from-primary/20 to-primary/5',
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-cream overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="section-inner">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <div className="gold-accent mx-auto mb-4" />
              <p className="text-secondary font-medium mb-2">What We Offer</p>
              <h2 className="text-3xl lg:text-4xl font-display font-semibold text-primary mb-4">
                Our Services
              </h2>
              <p className="text-gray-600">
                Comprehensive orthopedic care tailored to your needs
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out group ${
                  index === 4 ? 'md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none' : ''
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="h-full bg-white rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-card-hover transition-all duration-400 hover:-translate-y-2">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-display font-semibold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {service.description}
                  </p>

                  {/* Hover Indicator */}
                  <div className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-sm font-medium">Learn more</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mt-12 text-center"
            style={{ transitionDelay: '700ms' }}
          >
            <p className="text-gray-600 mb-4">
              Not sure which service you need? Schedule a consultation.
            </p>
            <a
              href="#appointment"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#appointment')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Book a Consultation
            </a>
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

export default Services;
