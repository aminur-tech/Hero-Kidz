import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiCalendar, FiClock, FiUser } from "react-icons/fi";

export default function BlogPage() {
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <main className="bg-white dark:bg-[#0a0a0c] min-h-screen transition-colors duration-500">
      {/* 1. Header & Hero Section */}
      <section className="relative pt-20 pb-12 px-4 max-w-4xl mx-auto text-center">
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ac75a8] mb-8 hover:gap-3 transition-all"
        >
          <FiArrowLeft /> Back to Blog
        </Link>
        
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className={`px-4 py-1.5 rounded-full bg-gradient-to-r ${brandGradient} text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-purple-500/20`}>
            Parenting
          </span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest dark:text-gray-500">
            • Learning
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] text-gray-900 dark:text-white mb-8 tracking-tight">
          Why Learning Toys Are <span className={`bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>Important</span> for Early Childhood
        </h1>

        <div className="flex items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400 font-medium">
          <div className="flex items-center gap-2"><FiCalendar className="text-[#9b7bb6]" /> Oct 24, 2023</div>
          <div className="flex items-center gap-2"><FiClock className="text-[#9b7bb6]" /> 6 min read</div>
        </div>
      </section>

      {/* 2. Featured Image with Floating Effect */}
      <section className="max-w-5xl mx-auto px-4 mb-16">
        <div className="relative group">
          <div className={`absolute -inset-4 bg-gradient-to-r ${brandGradient} opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500 rounded-[3rem]`} />
          <Image
            width={1200}
            height={600}
            src="https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8"
            alt="Kids learning toys"
            className="relative z-10 w-full h-[300px] md:h-[500px] object-cover rounded-[2.5rem] shadow-2xl border border-white/10"
          />
        </div>
      </section>

      {/* 3. Blog Content (Optimized Typography) */}
      <article className="max-w-3xl mx-auto px-6 prose prose-lg prose-gray dark:prose-invert 
        prose-headings:font-black prose-headings:tracking-tight 
        prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-p:leading-relaxed
        prose-blockquote:border-l-[#ac75a8] prose-blockquote:bg-purple-50/50 dark:prose-blockquote:bg-purple-900/10 prose-blockquote:rounded-r-2xl prose-blockquote:py-2
        prose-strong:text-gray-900 dark:prose-strong:text-white
        prose-li:marker:text-[#9b7bb6]">
        
        <p className="text-xl font-medium leading-relaxed text-gray-800 dark:text-gray-200">
          Childhood is the most important phase of human development. During
          these early years, children learn faster than at any other time in
          life. One of the most effective ways to support this is through <strong>educational toys</strong>.
        </p>

        <h2 className="text-xl font-medium leading-relaxed text-gray-800 dark:text-gray-200">Learning Through Play</h2>
        <p className="text-xl font-medium leading-relaxed text-gray-800 dark:text-gray-200">
          Learning toys help children understand numbers, shapes, colors, and
          basic logic without pressure. When kids play, they naturally explore,
          experiment, and solve problems.
        </p>

        <blockquote className="not-italic font-bold text-2xl text-[#ac75a8]">
          “Play is the highest form of research.” — Albert Einstein
        </blockquote>

        <h2 className="text-xl font-medium leading-relaxed text-gray-800 dark:text-gray-200">Boosting Cognitive Development</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li className="text-gray-700 dark:text-gray-300">Improves logical thinking</li>
          <li className="text-gray-700 dark:text-gray-300">Builds early math skills</li>
          <li className="text-gray-700 dark:text-gray-300">Enhances problem-solving ability</li>
        </ul>
      </article>

      {/* 4. Glassmorphism Author Box */}
      <section className="max-w-3xl mx-auto px-4 mt-20">
        <div className="relative p-8 rounded-[2rem] bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 backdrop-blur-xl flex flex-col md:flex-row items-center gap-6 overflow-hidden">
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${brandGradient} opacity-10 blur-3xl`} />
          
          <Image
            width={80} height={80}
            src="https://i.pravatar.cc/100?img=12"
            className="w-20 h-20 rounded-3xl object-cover shadow-lg border-2 border-white dark:border-gray-800"
            alt="Author"
          />
          <div className="text-center md:text-left relative z-10">
            <h4 className="text-xl font-bold text-gray-900 dark:text-white flex items-center justify-center md:justify-start gap-2">
              <FiUser className="text-[#9b7bb6]" /> Hero Kidz Editorial
            </h4>
            <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm leading-relaxed">
              Sharing expert insights on child development, learning psychology, and play-based education to help your little heroes grow.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Modern CTA Section */}
      <section className="mt-24 pb-20 px-4 text-center">
        <div className={`inline-block p-[2px] rounded-2xl bg-gradient-to-r ${brandGradient}`}>
          <div className="bg-white dark:bg-[#0a0a0c] rounded-[calc(1rem-2px)] px-10 py-12 md:px-20">
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-6 tracking-tight">
              Ready to Spark <br className="hidden md:block"/> Their Imagination?
            </h3>
            <Link 
              href="/products"
              className={`inline-block py-4 px-10 rounded-xl bg-gradient-to-r ${brandGradient} text-white font-black uppercase tracking-widest text-xs shadow-xl shadow-purple-500/30 hover:scale-105 transition-all active:scale-95`}
            >
              Browse Learning Toys
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}