import { useEffect, useRef } from 'react';
import { Award, GraduationCap, Stethoscope, ArrowRight } from 'lucide-react';

const About = () => {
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

  const qualifications = [
    {
      icon: GraduationCap,
      title: 'MBBS',
      subtitle: 'Liaquat University of Medical & Health Sciences',
      year: '2007',
    },
    {
      icon: Award,
      title: 'FCPS (Orthopedic Surgery)',
      subtitle: 'College of Physicians & Surgeons Pakistan',
      year: '2020',
    },
    {
      icon: Stethoscope,
      title: '15+ Years Experience',
      subtitle: 'Clinical practice in orthopedic surgery',
      year: 'Present',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-cream/50 -skew-x-12 transform origin-top-right" />

      <div className="section-container relative z-10">
        <div className="section-inner">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Column */}
            <div className="animate-on-scroll opacity-0 -translate-x-12 transition-all duration-1000 ease-out">
              <div className="relative">
                {/* Decorative Elements */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />

                {/* Image Frame */}
                <div className="relative rounded-2xl overflow-hidden shadow-elevated">
                  <div className="aspect-[4/5] bg-gradient-to-br from-cream to-cream-dark">
                    <img
                      src="/doctor-portrait.jpg"
                      alt="Dr. Rasheed Ahmed Bhatti"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
                </div>

                {/* Experience Badge */}
                <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-xl p-5 shadow-elevated">
                  <p className="text-3xl font-bold">15+</p>
                  <p className="text-sm opacity-90">Years of<br />Experience</p>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div>
              {/* Section Header */}
              <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mb-8">
                <div className="gold-accent mb-4" />
                <p className="text-secondary font-medium mb-2">About the Doctor</p>
                <h2 className="text-3xl lg:text-4xl font-display font-semibold text-primary mb-4">
                  Dedicated to Your Mobility & Well-Being
                </h2>
                <p className="text-gray-500">
                  Compassionate care with over 15 years of experience
                </p>
              </div>

              {/* Description */}
              <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mb-8 space-y-4"
                style={{ transitionDelay: '100ms' }}
              >
                <p className="text-gray-600 leading-relaxed">
                  Dr. Rasheed Ahmed Bhatti is a highly qualified orthopedic surgeon based in Hyderabad, 
                  Sindh. With an MBBS from Liaquat University of Medical & Health Sciences and FCPS in 
                  Orthopedic Surgery from the College of Physicians & Surgeons Pakistan, he brings both 
                  expertise and empathy to every patient interaction.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  His approach combines careful diagnosis, clear communication, and personalized treatment 
                  plans. Whether you're dealing with joint pain, fractures, or mobility issues, Dr. Bhatti 
                  ensures you understand your condition and treatment options every step of the way.
                </p>
              </div>

              {/* Qualifications */}
              <div className="space-y-4 mb-8">
                {qualifications.map((qual, index) => (
                  <div
                    key={qual.title}
                    className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out group"
                    style={{ transitionDelay: `${200 + index * 100}ms` }}
                  >
                    <div className="flex items-start gap-4 p-4 bg-cream/50 rounded-xl hover:bg-cream transition-colors duration-300">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <qual.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-gray-800">{qual.title}</h4>
                          <span className="text-sm text-secondary font-medium">{qual.year}</span>
                        </div>
                        <p className="text-sm text-gray-600">{qual.subtitle}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div
                className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out"
                style={{ transitionDelay: '500ms' }}
              >
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:text-secondary transition-colors group"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Learn More About Our Services
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .animate-visible {
          opacity: 1 !important;
          transform: translateY(0) translateX(0) !important;
        }
      `}</style>
    </section>
  );
};

export default About;
