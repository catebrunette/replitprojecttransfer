import { motion } from "framer-motion";
import headshot from "@assets/IMG_2120_1771879725080.JPG";
import goldFrame from "@assets/601R-AG__74790_1771884712204.jpg";

export default function Home() {
  return (
    <div className="min-h-screen pt-32 pb-32 px-6 md:px-12 flex flex-col relative overflow-hidden w-full max-w-[100vw]">
      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[75vh] relative z-10">
        
        <div className="lg:col-span-7 flex flex-col z-20 overflow-visible">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-visible pr-4 md:pr-0"
          >
            <h1 className="font-serif text-[clamp(3rem,8vw,8.5rem)] font-bold leading-[1.1] tracking-[0.15em] text-foreground mb-4 whitespace-nowrap">
              CATE<br/>BRUNETTE
            </h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-sans text-xl md:text-2xl font-light text-secondary max-w-lg mt-6">
              Advertising & Design Student crafting visual narratives at the University of San Francisco.
            </p>
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative h-[400px] md:h-[500px] w-full flex justify-center items-center mt-12 lg:mt-0">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
             animate={{ opacity: 1, scale: 1, rotate: 0 }}
             transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
             className="relative z-10 w-full max-w-sm aspect-[3/4]"
           >
              <div className="w-full h-full overflow-hidden blob-shape shadow-2xl relative bg-muted">
                <img 
                  src={headshot} 
                  alt="Cate Brunette" 
                  className="w-full h-full object-cover object-center scale-110 hover:scale-100 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay pointer-events-none"></div>
              </div>
           </motion.div>
           
           {/* Abstract decorative elements */}
           <motion.div 
             animate={{ rotate: 360 }} 
             transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
             className="absolute top-10 right-0 w-64 h-64 border border-primary/30 rounded-full border-dashed pointer-events-none"
           />
           <motion.div 
             animate={{ rotate: -360 }} 
             transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
             className="absolute bottom-0 left-10 w-32 h-32 border border-secondary/30 rounded-full pointer-events-none"
           />
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-secondary/70 pointer-events-none"
      >
        <span className="font-sans text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="16" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 4V20M12 20L6 14M12 20L18 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>
      
      {/* Gallery Section with Gold Frames */}
      <div className="max-w-[1400px] mx-auto w-full mt-24 lg:mt-32 relative z-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {[1, 2, 3].map((item, index) => (
            <motion.div 
              key={item}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex justify-center"
            >
              <div className="aspect-[4/5] w-full max-w-sm relative p-[12%] rounded-sm overflow-hidden flex items-center justify-center group cursor-pointer mix-blend-multiply">
                {/* Gold frame background */}
                <div 
                  className="absolute inset-0 z-0 bg-no-repeat bg-center bg-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${goldFrame})` }}
                ></div>
                
                {/* Image container that sits inside the frame */}
                <div className="w-full h-full relative z-10 shadow-[inset_0_10px_30px_rgba(0,0,0,0.8),0_0_10px_rgba(0,0,0,0.5)] bg-[#1a1110] flex flex-col items-center justify-center overflow-hidden transition-colors duration-500 group-hover:bg-[#2a1d1c]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white/30 mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:text-white/50">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <p className="text-white/40 font-sans text-xs tracking-widest uppercase text-center px-4 transition-opacity duration-300 group-hover:text-white/60">
                    Place Image Here
                  </p>
                  {/* Subtle glass reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none mix-blend-overlay"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
    </div>
  );
}