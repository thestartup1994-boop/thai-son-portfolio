import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../data";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 text-center">
        <div>
          <h2 className="text-2xl mb-4 font-heading">Case study not found.</h2>
          <Link to="/" className="text-[#d4af37] underline">Return Home</Link>
        </div>
      </div>
    );
  }

  return (
    <article className="pt-32 pb-24">
      {/* Header */}
      <header className="max-w-4xl mx-auto px-6 mb-16 text-center">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors mb-8 uppercase tracking-widest">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>
        <h1 className="font-heading text-4xl md:text-6xl font-light mb-6 leading-tight">{post.title}</h1>
        <p className="text-[#d4af37] uppercase tracking-widest text-sm">{post.date}</p>
      </header>

      {/* Cover Image */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto px-6 mb-24"
      >
        <img src={post.coverImage} alt={post.title} className="w-full aspect-[21/9] object-cover rounded-sm" />
      </motion.div>

      {/* Rich Text Content */}
      <div className="max-w-3xl mx-auto px-6 space-y-16">
        <div>
          <h2 className="font-heading text-2xl mb-6 text-white font-medium border-l-2 border-[#d4af37] pl-4">The Challenge</h2>
          <p className="text-gray-300 font-light text-lg leading-relaxed">{post.problem}</p>
        </div>

        <div>
          <h2 className="font-heading text-2xl mb-6 text-white font-medium border-l-2 border-[#d4af37] pl-4">Our Visual Solution</h2>
          <p className="text-gray-300 font-light text-lg leading-relaxed">{post.solution}</p>
        </div>

        {/* Before / After */}
        <div className="pt-8">
          <h2 className="font-heading text-2xl mb-8 text-center">Transformation</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="relative group overflow-hidden">
                <img src={post.beforeImage} alt="Before" className="w-full aspect-square object-cover opacity-60 grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100" />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 text-xs uppercase tracking-widest text-white/70">Before</div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <img src={post.afterImage} alt="After" className="w-full aspect-square object-cover" />
                <div className="absolute top-4 right-4 bg-[#d4af37] px-3 py-1 text-xs uppercase tracking-widest text-black font-semibold">After</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
