import { useEffect, useRef } from 'react';
import { MapPin, Clock, Navigation, ExternalLink } from 'lucide-react';

const Location = () => {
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

  const locations = [
    {
      name: 'Jeejal Maa Hospital',
      address: 'Qasimabad, Hyderabad, Sindh',
      hours: 'Monday - Saturday: 4:30 PM - 6:00 PM',
      isPrimary: true,
    },
    {
      name: 'Hilal-e-Ahmer Red Crescent Hospital',
      address: 'Latifabad, Hyderabad, Sindh',
      hours: 'Wednesday, Thursday, Saturday: 2:30 PM - 4:00 PM',
      isPrimary: false,
    },
    {
      name: 'Al-Khidmat Hospital',
      address: 'Latifabad, Hyderabad, Sindh',
      hours: 'Thursday, Saturday, Sunday: 10:00 PM - 11:00 PM',
      isPrimary: false,
    },
  ];

  return (
    <section
      id="location"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-cream/50" />
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="section-inner">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out">
              <div className="gold-accent mx-auto mb-4" />
              <p className="text-secondary font-medium mb-2">Find Us</p>
              <h2 className="text-3xl lg:text-4xl font-display font-semibold text-primary mb-4">
                Clinic Location
              </h2>
              <p className="text-gray-600">
                Conveniently located in Hyderabad, Sindh
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Map */}
            <div
              className="animate-on-scroll opacity-0 -translate-x-12 transition-all duration-1000 ease-out"
              style={{ transitionDelay: '100ms' }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-elevated h-full min-h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.758899879044!2d68.3666!3d25.3969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c70f6d3f5f3e7%3A0x2b1c5c6d8e9f0a1b!2sHyderabad%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1704067200000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '400px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Clinic Location Map"
                  className="absolute inset-0"
                />
                
                {/* Map Overlay Gradient */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
              </div>
            </div>

            {/* Locations Info */}
            <div className="space-y-4">
              {locations.map((location, index) => (
                <div
                  key={location.name}
                  className={`animate-on-scroll opacity-0 translate-x-12 transition-all duration-700 ease-out ${
                    location.isPrimary ? 'lg:-ml-8' : ''
                  }`}
                  style={{ transitionDelay: `${200 + index * 100}ms` }}
                >
                  <div
                    className={`p-6 rounded-xl transition-all duration-300 hover:shadow-card-hover ${
                      location.isPrimary
                        ? 'bg-primary text-white shadow-elevated'
                        : 'bg-cream/50 hover:bg-cream'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          location.isPrimary
                            ? 'bg-white/20'
                            : 'bg-primary/10'
                        }`}
                      >
                        <MapPin
                          className={`w-5 h-5 ${
                            location.isPrimary ? 'text-white' : 'text-primary'
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3
                            className={`font-display font-semibold ${
                              location.isPrimary ? 'text-white' : 'text-gray-800'
                            }`}
                          >
                            {location.name}
                          </h3>
                          {location.isPrimary && (
                            <span className="px-2 py-1 bg-white/20 text-white text-xs font-medium rounded">
                              Primary
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-sm mb-2 ${
                            location.isPrimary ? 'text-white/80' : 'text-gray-600'
                          }`}
                        >
                          {location.address}
                        </p>
                        <div
                          className={`flex items-center gap-2 text-sm ${
                            location.isPrimary ? 'text-white/70' : 'text-gray-500'
                          }`}
                        >
                          <Clock className="w-4 h-4" />
                          {location.hours}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Get Directions Button */}
              <div
                className="animate-on-scroll opacity-0 translate-x-12 transition-all duration-700 ease-out pt-4"
                style={{ transitionDelay: '500ms' }}
              >
                <a
                  href="https://www.google.com/maps/dir//Hyderabad,+Sindh,+Pakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                >
                  <Navigation className="w-5 h-5" />
                  Get Directions
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Emergency Note */}
          <div
            className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 ease-out mt-12"
            style={{ transitionDelay: '600ms' }}
          >
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
              <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-amber-800">For emergencies</p>
                <p className="text-sm text-amber-700">
                  Please call directly or visit the nearest hospital emergency department.
                </p>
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

export default Location;
