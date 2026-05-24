import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#0a0a0a] border-t border-white/5 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 mb-16">
          <div>
            <h2 className="font-heading text-4xl font-light mb-6 text-white">Let's create something <span className="italic text-[#d4af37] font-serif">extraordinary</span> together.</h2>
            <p className="text-gray-400 mb-8 max-w-md">
              We specialize in bringing Commercial F&B and Product photography to life with cinematic precision and elegance.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#d4af37]">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-gray-500 uppercase tracking-widest">Call or Zalo</span>
                  <a href="https://zalo.me" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">+84 987 654 321</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-gray-300">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#d4af37]">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-gray-500 uppercase tracking-widest">Email</span>
                  <a href="mailto:contact@thaisonmedia.com" className="hover:text-white transition-colors">contact@thaisonmedia.com</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-[#121212] p-8 rounded-lg border border-white/5">
            <h3 className="font-heading text-2xl font-medium mb-6">Inquiry Form</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Name</label>
                <input type="text" className="w-full bg-[#050505] border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#d4af37] transition-colors" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email</label>
                <input type="email" className="w-full bg-[#050505] border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#d4af37] transition-colors" placeholder="Your Email" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Project Details</label>
                <textarea rows={4} className="w-full bg-[#050505] border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#d4af37] transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
              </div>
              <button className="w-full bg-[#d4af37] hover:bg-[#fcd34d] text-black font-medium tracking-wide uppercase py-4 rounded-md transition-colors mt-4">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Thai Son Media. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Behance</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
