import { motion } from "framer-motion";
import headshot from "@assets/IMG_2120_1771879725080.JPG";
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
          <div className="aspect-[4/5] w-full max-w-sm mx-auto relative shadow-[0_30px_60px_rgba(0,0,0,0.7)] p-4 md:p-6 bg-gradient-to-br from-[#8a6d3b] via-[#f9e596] to-[#8a6d3b] rounded-sm">
            {/* Inner darker carved molding */}
            <div className="w-full h-full p-3 md:p-4 bg-gradient-to-tr from-[#4a3621] via-[#8a6d3b] to-[#2a1b15] shadow-[inset_0_0_20px_rgba(0,0,0,0.9)] rounded-sm">
              {/* Gold inner fillet */}
              <div className="w-full h-full p-2 bg-gradient-to-br from-[#dfb141] via-[#fcf6ba] to-[#dfb141] shadow-[0_0_15px_rgba(0,0,0,0.8)] rounded-sm">
                {/* Canvas/Matte inner shadow & border */}
                <div className="w-full h-full overflow-hidden relative border border-[#2a1b15] shadow-[inset_0_10px_30px_rgba(0,0,0,0.8)] bg-[#1a1110]">
                  <img 
                    src={headshot} 
                    alt="Cate Brunette Portrait" 
                    className="w-full h-full object-cover object-top scale-125 origin-top grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  {/* Subtle glass reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none mix-blend-overlay"></div>
                </div>
              </div>
            </div>
            
            {/* Corner ornaments */}
            <div className="absolute top-0 left-0 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-[#f9e596] to-[#b38728] rounded-br-full shadow-[2px_2px_6px_rgba(0,0,0,0.5)] border-b border-r border-[#8a6d3b]"></div>
            <div className="absolute top-0 right-0 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-bl from-[#f9e596] to-[#b38728] rounded-bl-full shadow-[-2px_2px_6px_rgba(0,0,0,0.5)] border-b border-l border-[#8a6d3b]"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-tr from-[#f9e596] to-[#b38728] rounded-tr-full shadow-[2px_-2px_6px_rgba(0,0,0,0.5)] border-t border-r border-[#8a6d3b]"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-tl from-[#f9e596] to-[#b38728] rounded-tl-full shadow-[-2px_-2px_6px_rgba(0,0,0,0.5)] border-t border-l border-[#8a6d3b]"></div>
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
              Beyond the classroom, I'm actively applying my skills as the Chief of Operations at Hilltop Ad Agency, the student-run agency at USF, where I collaborate with real clients to build campaigns. My approach to design blends strategic thinking with creative execution, drawing from my experience in social media content creation and hands-on customer service.
            </p>
            <p>
              Whether I'm curating editorial layouts, editing short-form video content, or managing events, I strive to create brand experiences that are not only aesthetically striking but also strategically sound. I believe the best advertising doesn't feel like an ad—it feels like a compelling story beautifully told.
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
              href="https://www.linkedin.com/in/cate-brunette-81209a344" 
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
        </motion.div>

      </div>
    </div>
  );
}