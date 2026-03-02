import { motion } from "framer-motion";
import { Link } from "wouter";
import headshot from "@assets/IMG_2120_1771879725080.JPG";
import goldFrame from "@assets/601R-AG__74790_1771884712204.jpg";
import frameImg1 from "@assets/lea-dr-001.jpg";
import frameImg2 from "@assets/lea-dr-002.jpg";
import frameImg3 from "@assets/lea-dr-005.jpg";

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
        className="w-full flex flex-col items-center gap-2 text-secondary/70 pointer-events-none mt-8 mb-4"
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
          {[
            { id: 1, img: frameImg1, link: "/about", label: "ABOUT" },
            { id: 2, img: frameImg2, link: "/work", label: "WORK" },
            { id: 3, img: frameImg3, link: "/art", label: "ART" }
          ].map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col items-center"
            >
              <Link href={item.link}>
                <div className="aspect-[4/5] w-full max-w-sm relative p-[12%] rounded-sm overflow-hidden flex items-center justify-center group cursor-pointer mix-blend-multiply mb-6">
                  {/* Gold frame background */}
                  <div 
                    className="absolute inset-0 z-0 bg-no-repeat bg-center bg-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${goldFrame})` }}
                  ></div>
                  
                  {/* Image container that sits inside the frame */}
                  <div className="w-full h-full relative z-10 shadow-[inset_0_10px_30px_rgba(0,0,0,0.8),0_0_10px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center overflow-hidden transition-colors duration-500">
                    <img 
                      src={item.img} 
                      alt={`Gallery Image ${item.id}`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Subtle glass reflection overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none mix-blend-overlay"></div>
                  </div>
                </div>
              </Link>
              <Link href={item.link}>
                <h3 className="font-serif text-2xl tracking-widest text-foreground hover:text-primary transition-colors cursor-pointer">
                  {item.label}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      
    </div>
  );
}