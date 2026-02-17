import { useState, useRef, useEffect } from 'react';
import './App.css';

// Country codes for phone dropdown
const countryCodes = [
  { code: '+91', country: 'India' },
  { code: '+44', country: 'UK' },
  { code: '+1', country: 'USA' },
  { code: '+86', country: 'China' },
  { code: '+81', country: 'Japan' },
  { code: '+49', country: 'Germany' },
  { code: '+33', country: 'France' },
  { code: '+971', country: 'UAE' },
  { code: '+65', country: 'Singapore' },
  { code: '+61', country: 'Australia' },
  { code: '+7', country: 'Russia' },
  { code: '+55', country: 'Brazil' },
  { code: '+91', country: 'India' },
  { code: '+44', country: 'UK' },
  { code: '+1', country: 'USA' },
  { code: '+86', country: 'China' },
  { code: '+81', country: 'Japan' },
  { code: '+49', country: 'Germany' },
  { code: '+33', country: 'France' },
  { code: '+971', country: 'UAE' },
  { code: '+65', country: 'Singapore' },
  { code: '+61', country: 'Australia' },
  { code: '+7', country: 'Russia' },
  { code: '+55', country: 'Brazil' },
  { code: '+34', country: 'Spain' },
  { code: '+39', country: 'Italy' },
  { code: '+82', country: 'Korea' },
  { code: '+62', country: 'Indonesia' },
  { code: '+60', country: 'Malaysia' },
  { code: '+66', country: 'Thailand' },
  { code: '+90', country: 'Turkey' },
  { code: '+52', country: 'Mexico' },
  { code: '+27', country: 'South Africa' },
  { code: '+46', country: 'Sweden' },
  { code: '+41', country: 'Switzerland' },
  { code: '+31', country: 'Netherlands' },
  { code: '+48', country: 'Poland' },
  { code: '+351', country: 'Portugal' },
  { code: '+45', country: 'Denmark' },
  { code: '+358', country: 'Finland' },
  { code: '+47', country: 'Norway' },
  { code: '+64', country: 'New Zealand' },
  { code: '+43', country: 'Austria' },
  { code: '+32', country: 'Belgium' },
  { code: '+420', country: 'Czech' },
  { code: '+36', country: 'Hungary' },
  { code: '+353', country: 'Ireland' },
  { code: '+972', country: 'Israel' },
  { code: '+966', country: 'Saudi Arabia' },
  { code: '+20', country: 'Egypt' },
  { code: '+92', country: 'Pakistan' },
  { code: '+880', country: 'Bangladesh' },
  { code: '+94', country: 'Sri Lanka' },
  { code: '+95', country: 'Myanmar' },
  { code: '+84', country: 'Vietnam' },
  { code: '+63', country: 'Philippines' },
];

// 525 Logo Component - Using exact SVG paths from user
const Logo525 = ({ className = "w-40 h-auto" }: { className?: string }) => (
  <svg
    viewBox="0 0 456 179"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path d="M129.038 0H13.0908V16.1522H129.038V0Z" fill="#FFFFFD" />
    <path d="M71.0643 32.0994C37.6712 32.0994 9.42742 54.6176 0.742921 85.2823H17.7276C25.8101 63.6736 46.6631 48.2516 71.0643 48.2516C102.459 48.2516 127.987 73.7927 127.987 105.175C127.987 136.557 102.446 162.098 71.0643 162.098C45.6 162.098 23.9912 145.292 16.7413 122.185H0C7.68539 154.297 36.6337 178.237 71.0643 178.237C111.361 178.237 144.14 145.459 144.14 105.175C144.14 64.8904 111.361 32.0994 71.0643 32.0994Z" fill="#FFFFFD" />
    <path d="M440.898 0H324.951V16.1522H440.898V0Z" fill="#FFFFFD" />
    <path d="M382.938 32.0994C348.648 32.0994 319.802 55.8345 311.976 87.7417H328.756C336.121 64.852 357.64 48.2516 382.938 48.2516C414.32 48.2516 439.861 73.7927 439.861 105.175C439.861 136.557 414.32 162.098 382.938 162.098C358.383 162.098 337.414 146.471 329.447 124.657H312.501C321.045 155.527 349.378 178.25 382.938 178.25C423.222 178.25 456 145.472 456 105.187C456 64.9032 423.222 32.1122 382.938 32.1122V32.0994Z" fill="#FFFFFD" />
    <path d="M285.935 162.085H169.988V178.237H285.935V162.085Z" fill="#FFFFFD" />
    <path d="M227.962 2.42092C194.069 2.42092 165.492 25.618 157.269 56.9744H174.138C181.836 34.6483 203.061 18.573 227.962 18.573C259.356 18.573 284.885 44.1142 284.885 75.4962C284.885 106.878 259.344 132.419 227.962 132.419C203.01 132.419 181.76 116.28 174.1 93.8899H157.243C165.415 125.31 194.031 148.571 227.962 148.571C268.259 148.571 301.037 115.793 301.037 75.4962C301.037 35.1991 268.259 2.42092 227.962 2.42092Z" fill="#FFFFFD" />
  </svg>

);

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => { });
    }

    // Fetch user's country code based on IP
    const fetchCountryCode = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        if (data && data.country_calling_code) {
          const callingCode = data.country_calling_code; // e.g., "+1"

          // Check if we support this country code
          const supportedCode = countryCodes.find(c => c.code === callingCode);

          if (supportedCode) {
            setFormData(prev => ({ ...prev, countryCode: callingCode }));
          }
        }
      } catch (error) {
        console.error('Error fetching country code:', error);
        // Default to +91 is already set in initial state
      }
    };

    fetchCountryCode();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', countryCode: '+91', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <div className="w-full max-w-md mx-auto text-center">

          {/* Logo */}
          <div className="mb-6 sm:mb-8 flex justify-center">
            <Logo525 className="w-32 sm:w-40 h-auto" />
          </div>

          {/* Headline */}
          <h1 className="text-white text-lg sm:text-xl md:text-2xl font-normal mb-2 leading-relaxed px-2">
            We're working to make your web experience better.
          </h1>

          {/* Subheadline */}
          <p className="text-white/80 text-base sm:text-lg mb-6 sm:mb-8">
            Let's get in touch
          </p>

          {/* Contact Form */}
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Name"
                className="glass-input w-full"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Email"
                className="glass-input w-full"
              />

              <div className="flex gap-2 sm:gap-3">
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  className="glass-input w-28 sm:w-32 text-sm"
                >
                  {countryCodes.map((c, i) => (
                    <option key={`${c.code}-${i}`} value={c.code} className="bg-gray-900 text-white">
                      {c.country} ({c.code})
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  className="glass-input flex-1"
                />
              </div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Message"
                className="glass-input w-full resize-none"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-4 py-3 sm:py-3.5 bg-[#8456FF] text-white font-medium rounded-lg hover:bg-[#6b45cc] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          ) : (
            <div className="text-white py-8 sm:py-12">
              <p className="text-xl sm:text-2xl mb-2">Thank you!</p>
              <p className="text-white/70 text-sm sm:text-base">We'll get back to you soon.</p>
            </div>
          )}

          {/* Social Links */}
          {/* <div className="flex justify-center gap-5 sm:gap-6 mt-6 sm:mt-8">
            <a
              href="https://www.facebook.com/525investments"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-[#8456FF] transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <a
              href="https://www.instagram.com/525investments"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-[#8456FF] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
            <a
              href="https://www.linkedin.com/company/525-investments"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-[#8456FF] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div> */}
        </div>
      </main>
    </div>
  );
}

export default App;
