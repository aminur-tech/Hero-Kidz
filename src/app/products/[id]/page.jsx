import { getSingleProduct } from "@/actions/server/product";
import CartButton from "@/components/buttons/CartButton";
import Image from "next/image";
import React from "react";
import { FaStar, FaShieldAlt, FaTruck, FaUndo } from "react-icons/fa";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getSingleProduct(id);

  return {
    title: `${product.title} | Hero Kidz`,
    description: product.description?.slice(0, 160) || "Educational toy designed for kids.",
    openGraph: {
      title: product.title,
      images: [{ url: product.image, alt: product.title }],
    },
  };
}

const ProductDetails = async ({ params }) => {
  const { id } = await params;
  const product = await getSingleProduct(id);
  const { title, image, price, discount, ratings, reviews, sold, description, info, qna } = product;

  const discountedPrice = price - (price * discount) / 100;
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0a0c] transition-colors duration-500 py-12">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Image Gallery Style */}
          <div className="space-y-4">
            <div className="relative group rounded-[3rem] overflow-hidden bg-gray-50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 shadow-2xl">
              <Image
                width={800}
                height={800}
                src={image}
                alt={title}
                className="w-full h-[500px] object-contain p-8 group-hover:scale-105 transition-transform duration-700"
              />
              {discount > 0 && (
                <div className={`absolute top-6 left-6 px-4 py-2 rounded-2xl bg-gradient-to-r ${brandGradient} text-white text-xs font-black uppercase tracking-widest shadow-lg`}>
                  {discount}% OFF
                </div>
              )}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col">
            <nav className="text-[10px] font-black uppercase tracking-[0.3em] text-[#ac75a8] mb-4">
              Premium Workshop Selection
            </nav>
            
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6 leading-tight tracking-tighter">
              {title}
            </h1>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-gray-100 dark:border-white/5">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400 text-sm">
                  {Array.from({ length: 5 }, (_, i) => (
                    <FaStar key={i} className={i < Math.round(ratings) ? "" : "opacity-20"} />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                  {ratings} ({reviews} Reviews)
                </span>
              </div>
              <div className="h-4 w-[1px] bg-gray-200 dark:bg-white/10" />
              <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                {sold}+ Sold
              </span>
            </div>

            {/* Price Section */}
            <div className="mb-10">
               <div className="flex items-baseline gap-4">
                  <span className={`text-5xl font-black bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
                    ৳{discountedPrice}
                  </span>
                  {discount > 0 && (
                    <span className="text-xl text-gray-400 line-through font-medium">৳{price}</span>
                  )}
               </div>
               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Inclusive of all taxes</p>
            </div>

            {/* CTA Button */}
            <div className="mb-10">
              <CartButton product={{ ...product, _id: product._id.toString() }} />
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 p-6 rounded-[2rem] bg-gray-50 dark:bg-white/[0.03] border border-gray-100 dark:border-white/5">
              <div className="flex flex-col items-center text-center gap-2">
                <FaShieldAlt className="text-[#ac75a8]" />
                <span className="text-[9px] font-black uppercase tracking-tighter dark:text-gray-400">Safe Material</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <FaTruck className="text-[#ac75a8]" />
                <span className="text-[9px] font-black uppercase tracking-tighter dark:text-gray-400">Fast Delivery</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <FaUndo className="text-[#ac75a8]" />
                <span className="text-[9px] font-black uppercase tracking-tighter dark:text-gray-400">7-Day Return</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Details Section */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Description & Q&A */}
          <div className="lg:col-span-8 space-y-16">
            <section>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight">The Story</h3>
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                {description?.split("\n\n").map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-8 uppercase tracking-tight">Questions & Answers</h3>
              <div className="space-y-4">
                {qna?.map((item, i) => (
                  <div key={i} className="p-6 rounded-3xl bg-gray-50/50 dark:bg-white/[0.02] border border-gray-100 dark:border-white/5 hover:border-[#ac75a8]/30 transition-colors">
                    <p className="font-bold text-gray-900 dark:text-white flex gap-3">
                      <span className="text-[#ac75a8]">Q.</span> {item.question}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 pl-7">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Key Features Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 p-8 rounded-[2.5rem] bg-gradient-to-br from-gray-50 to-white dark:from-white/[0.03] dark:to-transparent border border-gray-100 dark:border-white/5">
              <h3 className="text-sm font-black text-[#ac75a8] uppercase tracking-[0.2em] mb-6">Key Features</h3>
              <ul className="space-y-4">
                {info?.map((item, i) => (
                  <li key={i} className="flex gap-4 text-sm font-bold text-gray-600 dark:text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ac75a8] mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;