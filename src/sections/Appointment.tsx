import { useState, useEffect, useRef } from 'react';
import { Phone, MapPin, Clock, Calendar, User, MessageSquare, CheckCircle, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const Appointment = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    message: '',
  });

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({ name: '', phone: '', date: '', time: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const infoCards = [
    {
      icon: Phone,
      title: 'Phone',
      content: '+92 302 309 0042',
      href: 'tel:+923023090042',
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'Hyderabad, Sindh, Pakistan',
      href: '#location',
    },
    {
      icon: Clock,
      title: 'Clinic Hours',
      content: 'Mon - Sat: 4:30 PM - 6:00 PM',
      href: null,
    },
  ];

  const timeSlots = [
    '4:30 PM',
    '5:00 PM',
    '5:30 PM',
  ];

  return (
    <section
      id="appointment"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-cream/50" />
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div className="section-inner">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left Column - Info */}
            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-32">
                {/* Section Header */}
                <div className="animate-on-scroll opacity-0 -translate-x-12 transition-all duration-700 ease-out mb-8">
                  <div className="gold-accent mb-4" />
                  <p className="text-secondary font-medium mb-2">Book Your Visit</p>
                  <h2 className="text-3xl lg:text-4xl font-display font-semibold text-primary mb-4">
                    Request an Appointment
                  </h2>
                  <p className="text-gray-600">
                    Fill out the form and our team will contact you within 24 hours to confirm your appointment. 
                    For urgent concerns, please call directly.
                  </p>
                </div>

                {/* Info Cards */}
                <div className="space-y-4 mb-8">
                  {infoCards.map((card, index) => (
                    <div
                      key={card.title}
                      className="animate-on-scroll opacity-0 -translate-x-12 transition-all duration-700 ease-out"
                      style={{ transitionDelay: `${100 + index * 100}ms` }}
                    >
                      {card.href ? (
                        <a
                          href={card.href}
                          className="flex items-start gap-4 p-4 bg-cream/50 rounded-xl hover:bg-cream transition-colors group"
                          onClick={(e) => {
                            if (card.href?.startsWith('#')) {
                              e.preventDefault();
                              document.querySelector(card.href)?.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                        >
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                            <card.icon className="w-5 h-5 text-primary group-hover:text-white" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">{card.title}</p>
                            <p className="font-medium text-gray-800">{card.content}</p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-start gap-4 p-4 bg-cream/50 rounded-xl">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <card.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">{card.title}</p>
                            <p className="font-medium text-gray-800">{card.content}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Trust Badges */}
                <div
                  className="animate-on-scroll opacity-0 -translate-x-12 transition-all duration-700 ease-out flex flex-wrap gap-3"
                  style={{ transitionDelay: '400ms' }}
                >
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full">
                    <CheckCircle className="w-4 h-4" />
                    PMDC Verified
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary/20 text-secondary-dark text-sm font-medium rounded-full">
                    <CheckCircle className="w-4 h-4" />
                    15+ Years Experience
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full">
                    <CheckCircle className="w-4 h-4" />
                    600+ Reviews
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-3">
              <div
                className="animate-on-scroll opacity-0 translate-x-12 transition-all duration-700 ease-out bg-white rounded-2xl shadow-elevated p-6 lg:p-10"
                style={{ transitionDelay: '200ms' }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-gray-800">Appointment Request</h3>
                    <p className="text-sm text-gray-500">All fields are required</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                        className="input-field pl-12"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+92 3XX XXXXXXX"
                        className="input-field pl-12"
                      />
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Time
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="input-field"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Message (Optional)
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Briefly describe your concern..."
                        className="input-field pl-12 resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Calendar className="w-5 h-5" />
                        Request Appointment
                      </>
                    )}
                  </button>

                  <p className="text-center text-sm text-gray-500">
                    Our team will contact you within 24 hours to confirm your appointment.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <DialogTitle className="text-center text-xl">Thank You!</DialogTitle>
            <DialogDescription className="text-center">
              Your appointment request has been received. Our team will contact you within 24 hours to confirm your appointment.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <button
              onClick={() => setShowSuccess(false)}
              className="w-full btn-primary"
            >
              Got it
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <style>{`
        .animate-visible {
          opacity: 1 !important;
          transform: translateY(0) translateX(0) !important;
        }
      `}</style>
    </section>
  );
};

export default Appointment;
