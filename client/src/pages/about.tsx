import { motion } from "framer-motion";
import headshot from "@assets/IMG_0652_1775499299327.jpg";
import resumePdf from "@assets/Cate_Brunette_Resume_(3)_1771884421931.pdf";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-4 lg:sticky lg:top-32"
        >
          <div className="aspect-[4/5] w-full max-w-sm mx-auto relative shadow-[0_20px_40px_rgba(0,0,0,0.4)] rounded-sm overflow-hidden bg-muted">
            <img 
              src={headshot} 
              alt="Cate Brunette Portrait" 
              className="w-full h-full object-cover object-top transition-all duration-700"
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-8 flex flex-col"
        >
          <div className="space-y-8 font-sans text-lg text-secondary font-light leading-relaxed">
            <p>
              Hi, I'm <strong className="font-medium text-foreground">Cate Brunette</strong>. I'm currently a student at the University of San Francisco pursuing a BA in Advertising with a minor in Design. I'm passionate about exploring how visual communication can shape human connection and brand narratives.
            </p>
            <p>
              Beyond the classroom, I'm actively applying my skills as the Chief of Operations at Hilltop Ad Agency, the student-run agency at USF, where I collaborate with real clients to build campaigns. My approach to design blends strategic thinking with creative execution, drawing from my experience working with clients and hands-on customer service.
            </p>
            <p>
              I enjoy being creative in my work and strive to work hard in everything I do. I believe that the best advertising and design is innovative and unique and tells a story.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-border pt-12">
            <div>
              <h3 className="font-sans text-sm tracking-widest uppercase font-medium mb-8 text-foreground">Experience</h3>
              <div className="space-y-8">
                <div>
                  <h4 className="font-serif text-xl font-medium text-foreground">Chief of Operations</h4>
                  <p className="font-sans text-sm text-secondary mt-1">Hilltop Ad Agency • Aug 2025 - Present</p>
                  <p className="font-sans text-sm font-light text-secondary mt-2">Managing schedules, social media, and collaborating with startups and non-profits on ad campaigns.</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-foreground">Social Media Volunteer</h4>
                  <p className="font-sans text-sm text-secondary mt-1">Wild Women • Aug 2025 - Dec 2025</p>
                  <p className="font-sans text-sm font-light text-secondary mt-2">Edited short-form video content and designed Canva graphics aligned with the organization's image.</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-foreground">Sales Associate</h4>
                  <p className="font-sans text-sm text-secondary mt-1">Marine Layer • May 2025 - Present</p>
                </div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-foreground">Sales Associate</h4>
                  <p className="font-sans text-sm text-secondary mt-1">Madewell • Jun 2023 - Aug 2024</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-12">
              <div>
                <h3 className="font-sans text-sm tracking-widest uppercase font-medium mb-8 text-foreground">Education</h3>
                <div className="space-y-8">
                  <div>
                    <h4 className="font-serif text-xl font-medium text-foreground">University of San Francisco</h4>
                    <p className="font-sans text-sm text-secondary mt-1">BA Advertising, Minor in Design<br/>2024 - 2027</p>
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-medium text-foreground">University of Oregon</h4>
                    <p className="font-sans text-sm text-secondary mt-1">2023 - 2024</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-sans text-sm tracking-widest uppercase font-medium mb-6 text-foreground">Skills & Tools</h3>
                <ul className="space-y-3 font-sans text-secondary font-light">
                  <li>• Adobe Illustrator & Photoshop</li>
                  <li>• Canva Design</li>
                  <li>• Social Media Strategy</li>
                  <li>• Short-Form Video Editing</li>
                  <li>• Project Organization</li>
                  <li>• Customer Experience Focus</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-16 flex flex-col sm:flex-row gap-6">
            <a 
              href="https://www.linkedin.com/in/cate-brunette-81209a344/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-foreground text-background font-sans text-sm uppercase tracking-widest hover:bg-primary transition-colors group"
            >
              Connect on LinkedIn
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                <path d="M1 11L11 1M11 1H3.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            
            <a 
              href={resumePdf} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 border border-foreground text-foreground font-sans text-sm uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors group"
            >
              Download Resume
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-1 transition-transform">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </a>
          </div>

          {/* Contact Form Section */}
          <div className="mt-24 pt-16 border-t border-border">
            <h3 className="font-serif text-3xl font-medium text-foreground mb-6">Get in Touch</h3>
            <p className="font-sans text-secondary font-light mb-10 max-w-2xl">
              Interested in collaborating or just want to say hi? Send me a message below and it will go straight to my inbox.
            </p>
            <form 
              action="https://formsubmit.co/catebrunette@icloud.com" 
              method="POST" 
              className="space-y-6 max-w-2xl"
            >
              <input type="hidden" name="_captcha" value="false" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="font-sans text-sm tracking-widest uppercase text-foreground">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    className="w-full bg-transparent border border-border px-4 py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="font-sans text-sm tracking-widest uppercase text-foreground">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    className="w-full bg-transparent border border-border px-4 py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="font-sans text-sm tracking-widest uppercase text-foreground">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={5} 
                  required 
                  className="w-full bg-transparent border border-border px-4 py-3 font-sans text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-foreground text-background font-sans text-sm uppercase tracking-widest hover:bg-primary transition-colors group"
              >
                Send Message
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </div>
  );
}