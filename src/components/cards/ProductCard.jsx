import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import CartButton from "../buttons/CartButton";

const ProductCard = ({ product }) => {
  const { title, image, price, ratings, reviews, sold, _id } = product;

  // Unique brand gradient
  const brandGradient = "from-[#9b7bb6] via-[#ac75a8] to-[#bc709b]";

  return (
    <div className="group relative bg-white dark:bg-[#121214] border border-gray-100 dark:border-gray-800 rounded-3xl shadow-sm hover:shadow-xl dark:hover:shadow-purple-500/10 transition-all duration-500 overflow-hidden">
      
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden p-4 bg-gray-50 dark:bg-gray-800/30">
        <Image
          width={300}
          height={300}
          src={image}
          alt={title}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
          priority={false}
        />
        
        <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/70 dark:bg-black/50 backdrop-blur-md border border-white/20 dark:border-gray-700 shadow-sm">
          <p className="text-[10px] font-bold text-gray-600 dark:text-gray-300 uppercase tracking-tighter">
            {sold} Sold
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 space-y-3">
        <div>
          <h2 className="text-base font-bold text-gray-800 dark:text-gray-100 truncate group-hover:text-[#9b7bb6] transition-colors">
            {title}
          </h2>
          
          <div className="flex items-center gap-2 mt-1">
            <div className="flex text-yellow-400 text-[10px]">
              {[...Array(5)].map((_, i) => (
                <FaStar 
                  key={i} 
                  className={i < Math.round(ratings) ? "opacity-100" : "opacity-20 dark:opacity-10"} 
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-gray-400 dark:text-gray-500">
              ({reviews} reviews)
            </span>
          </div>
        </div>

        {/* Price Section */}
        <div className="flex items-baseline gap-0.5">
          <span className="text-xs font-bold text-[#ac75a8] dark:text-[#bc709b]">৳</span>
          <span className={`text-xl font-black bg-gradient-to-r ${brandGradient} bg-clip-text text-transparent`}>
            {price}
          </span>
        </div>

        {/* Actions Row */}
        <div className="flex items-center gap-2 pt-1">
          <div className="flex-1 scale-95 origin-left">
            <CartButton product={{ ...product, _id: _id.toString() }} />
          </div>

          <Link
            href={`/products/${_id}`}
            className={`relative flex-1 overflow-hidden rounded-xl py-2.5 text-center transition-all duration-300 active:scale-95 group/btn shadow-md hover:shadow-lg shadow-purple-500/20`}
          >
            {/* Background Gradient Layer */}
            <div className={`absolute inset-0 bg-gradient-to-r ${brandGradient} transition-opacity duration-300`} />
            
            {/* Shine Effect */}
            <div className="absolute inset-0 w-full h-full bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 skew-x-[-20deg]" />
            
            <span className="relative z-10 text-[10px] font-black uppercase tracking-widest text-white">
              Details
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;