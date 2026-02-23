import { motion } from "framer-motion";
import headshot from "@assets/IMG_2120_1771879725080.JPG";

export default function Home() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 flex flex-col justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        <div className="lg:col-span-7 flex flex-col z-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <h1 className="font-serif text-7xl md:text-[8rem] lg:text-[10rem] font-bold leading-[0.85] tracking-tighter text-foreground mb-4">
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
          
          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1, delay: 0.4 }}
             className="mt-12 flex gap-8"
          >
             <a href="/work" className="font-sans text-sm tracking-widest uppercase font-medium border-b border-primary text-primary pb-1 hover:text-foreground hover:border-foreground transition-colors">
               View Selected Works
             </a>
             <a href="/about" className="font-sans text-sm tracking-widest uppercase font-medium border-b border-transparent text-secondary pb-1 hover:text-foreground hover:border-foreground transition-colors">
               Read My Story
             </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative h-[500px] md:h-[600px] w-full flex justify-center items-center mt-12 lg:mt-0">
           <motion.div 
             initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
             animate={{ opacity: 1, scale: 1, rotate: 0 }}
             transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
             className="relative z-10 w-full max-w-md aspect-[3/4]"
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
      
      {/* Background typography decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0 opacity-[0.03]">
        <h2 className="font-serif text-[20vw] font-bold leading-none tracking-tighter whitespace-nowrap">
          CREATIVE
        </h2>
      </div>
    </div>
  );
}