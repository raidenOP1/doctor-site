import { Phone, MapPin, MessageCircle, ExternalLink } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Request Appointment', href: '#appointment' },
    { label: 'Clinic Location', href: '#location' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-primary-dark text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Main Footer */}
      <div className="section-container relative z-10 py-16 lg:py-20">
        <div className="section-inner">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-xl font-display font-semibold mb-1">
                  Dr. Rasheed Ahmed Bhatti
                </h3>
                <p className="text-secondary font-medium">
                  Orthopedic Surgeon
                </p>
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Trusted care for bones, joints, and mobility. Providing compassionate, 
                patient-centered orthopedic care in Hyderabad, Sindh.
              </p>
              
              {/* Certifications */}
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/10 text-white/80 text-xs rounded-full">
                  MBBS
                </span>
                <span className="px-3 py-1 bg-white/10 text-white/80 text-xs rounded-full">
                  FCPS (Orthopedic Surgery)
                </span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary text-xs rounded-full">
                  PMDC Verified
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-white/70 hover:text-secondary transition-colors text-sm inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-secondary transition-all duration-300" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-display font-semibold mb-6">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="tel:+923023090042"
                    className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group"
                  >
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-white/50">Phone</p>
                      <p className="text-sm">+92 302 309 0042</p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/923023090042"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group"
                  >
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-whatsapp/20 transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-white/50">WhatsApp</p>
                      <p className="text-sm">+92 302 309 0042</p>
                    </div>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-white/70">
                    <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-white/50">Location</p>
                      <p className="text-sm">Hyderabad, Sindh, Pakistan</p>
                    </div>
                  </div>
                </li>
              </ul>

              {/* Get Directions */}
              <a
                href="https://www.google.com/maps/dir//Hyderabad,+Sindh,+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-secondary hover:text-secondary-light transition-colors text-sm"
              >
                Get Directions
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="section-container py-6">
          <div className="section-inner">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/50 text-sm text-center md:text-left">
                © {currentYear} Dr. Rasheed Ahmed Bhatti. All rights reserved.
              </p>
              <p className="text-white/50 text-sm">
                PMDC Verified | MBBS, FCPS (Orthopedic Surgery)
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
