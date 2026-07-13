import { Zap, Mail, MapPin, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Footer() {
  const { ref, isInView } = useInView();

  return (
    <>
      {/* CTA Section */}
      <section id="contact" className="relative py-28 lg:py-36 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-medical-100/30 to-emerald-100/30 blur-3xl" />
        </div>

        <div ref={ref} className="relative max-w-4xl mx-auto px-6 lg:px-8">
          <div className={`relative p-12 sm:p-16 rounded-[32px] bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 text-white overflow-hidden ${isInView ? 'animate-scale-in' : 'opacity-0'}`}>
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '32px 32px'
            }} />
            {/* Gradient orbs */}
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-medical-600/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-emerald-600/20 blur-3xl" />

            <div className="relative text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-8">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[13px] font-semibold text-gray-300 tracking-wide uppercase">
                  Now Accepting Pilots
                </span>
              </div>

              <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-extrabold leading-[1.1] tracking-tight">
                Ready to bring AI screening
                <br className="hidden sm:block" />
                <span className="bg-gradient-to-r from-medical-400 to-emerald-400 bg-clip-text text-transparent">
                  to your community?
                </span>
              </h2>

              <p className="mt-6 text-[18px] text-gray-400 leading-relaxed max-w-xl mx-auto">
                Partner with us to deploy NoiSnap AI in your health programs.
                We're working with NGOs, state health missions, and hospitals.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:hello@noisnapai.com"
                  className="group inline-flex items-center gap-2.5 px-8 py-4 text-[15px] font-semibold text-gray-900 bg-white rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-[2px]"
                >
                  <Mail className="w-4 h-4" />
                  Get in Touch
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2.5 px-8 py-4 text-[15px] font-semibold text-white bg-white/10 border border-white/10 rounded-2xl hover:bg-white/15 transition-all duration-300"
                >
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-12 md:gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <a href="#" className="flex items-center gap-2.5 mb-5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-medical-600 to-emerald-500 flex items-center justify-center shadow-md">
                  <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-[18px] font-bold text-gray-900 tracking-tight">
                  NoiSnap<span className="gradient-text"> AI</span>
                </span>
              </a>
              <p className="text-[14px] text-gray-500 leading-relaxed mb-6">
                AI-powered diabetic foot monitoring for community health workers. Making preventive care accessible at the last mile.
              </p>
              <div className="flex items-center gap-3">
                <a href="#" className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-300 transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-300 transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" className="w-9 h-9 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:border-gray-300 transition-all">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-[13px] font-semibold text-gray-900 uppercase tracking-wider mb-5">Product</h4>
              <ul className="space-y-3">
                {['Features', 'How It Works', 'Pricing', 'Case Studies', 'Documentation'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[14px] text-gray-500 hover:text-gray-900 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-[13px] font-semibold text-gray-900 uppercase tracking-wider mb-5">Company</h4>
              <ul className="space-y-3">
                {['About Us', 'Team', 'Careers', 'Blog', 'Press Kit'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[14px] text-gray-500 hover:text-gray-900 transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[13px] font-semibold text-gray-900 uppercase tracking-wider mb-5">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <span className="text-[14px] text-gray-500">hello@noisnapai.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <span className="text-[14px] text-gray-500">Bengaluru, Karnataka, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[13px] text-gray-400">
              © {new Date().getFullYear()} NoiSnap AI. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-[13px] text-gray-400 hover:text-gray-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-[13px] text-gray-400 hover:text-gray-600 transition-colors">Terms of Service</a>
              <a href="#" className="text-[13px] text-gray-400 hover:text-gray-600 transition-colors">HIPAA Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
