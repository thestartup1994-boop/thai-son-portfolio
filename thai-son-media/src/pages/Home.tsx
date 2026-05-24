import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { galleryData, Category, blogPosts } from "../data";
import { ArrowRight } from "lucide-react";

export function Home() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  
  const filteredGallery = activeCategory === "All" 
    ? galleryData 
    : galleryData.filter(item => item.category === activeCategory);

  const categories: Category[] = ["All", "White-Background (E-Commerce)", "Hero Concept", "Cinematic Video"];

  const handleScrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pt-0">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-[#050505]/60 to-[#050505]"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#d4af37] font-medium tracking-[0.2em] uppercase text-sm mb-6"
          >
            Thai Son Media
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-heading text-5xl md:text-7xl font-light text-white leading-tight mb-8"
          >
            Commercial F&B & <br />
            <span className="font-serif italic text-white/90">Product Photography</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light"
          >
            We craft visual stories that elevate brands. From clean e-commerce silhouettes to dramatic culinary cinematography.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button 
              onClick={handleScrollToContact}
              className="px-8 py-4 bg-white text-black font-semibold tracking-wide uppercase text-sm rounded-sm hover:bg-[#d4af37] transition-all duration-300"
            >
              Get a Quote
            </button>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <h2 className="font-heading text-4xl mb-4">Selected Works</h2>
          <div className="w-12 h-[1px] bg-[#d4af37] mb-12"></div>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm tracking-wider uppercase transition-colors duration-300 ${
                  activeCategory === cat ? "text-[#d4af37]" : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              key={item.id}
              className={`group relative overflow-hidden bg-[#121212] ${
                item.span === "tall" ? "md:row-span-2" : ""
              } ${item.span === "wide" ? "md:col-span-2" : ""} ${
                item.span === "large" ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div className="aspect-[4/5] md:aspect-auto h-full w-full">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <p className="text-[#d4af37] text-xs font-semibold tracking-widest uppercase mb-2">
                  {item.category}
                </p>
                <h3 className="text-white font-heading text-xl font-medium">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Blog / Case Studies Section */}
      <section id="projects" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16 border-b border-white/5 pb-8">
            <div>
              <h2 className="font-heading text-4xl mb-4">Case Studies</h2>
              <div className="w-12 h-[1px] bg-[#d4af37]"></div>
            </div>
            <Link to="/#projects" className="hidden md:flex items-center gap-2 text-sm text-gray-400 hover:text-[#d4af37] transition-colors uppercase tracking-widest">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {blogPosts.map((post) => (
              <Link to={`/blog/${post.id}`} key={post.id} className="group cursor-pointer">
                <div className="overflow-hidden mb-6 rounded-sm">
                  <img src={post.coverImage} alt={post.title} className="w-full aspect-[16/9] object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">{post.date}</p>
                <h3 className="font-heading text-2xl mb-4 group-hover:text-[#d4af37] transition-colors">{post.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed mb-6">{post.summary}</p>
                <p className="flex items-center gap-2 text-sm text-white font-medium uppercase tracking-wider group-hover:text-[#d4af37] transition-colors">
                  Read Case Study <ArrowRight size={14} />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
