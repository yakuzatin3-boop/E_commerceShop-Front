// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useEffect } from "react";

// const products = [
//   {
//     image:
//       "https://i.pinimg.com/1200x/c2/21/ef/c221ef87437e07cde1b0eefc7fff213b.jpg",
//     title: "Performance",
//     subtitle: "Next Generation Technology",
//     desc: "Experience lightning-fast performance designed for creators, gamers, and professionals. Built with cutting-edge hardware and intelligent software to help you achieve more every day.",
//     stats: "50K+ Happy Customers",
//   },
//   {
//     image:
//       "https://i.pinimg.com/1200x/03/d4/09/03d4094e11bce4da628dda0b7ca76aac.jpg",
//     title: "Innovation",
//     subtitle: "AI Powered Future",
//     desc: "Discover a smarter way to work and connect. Advanced AI features help boost productivity, creativity, and efficiency in every aspect of your digital life.",
//     stats: "98% Customer Satisfaction",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
//     title: "Health",
//     subtitle: "Your Wellness Partner",
//     desc: "Monitor your health, track activities, and gain valuable insights to maintain a balanced lifestyle with real-time analytics and smart recommendations.",
//     stats: "1M+ Health Records Tracked",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
//     title: "Sound",
//     subtitle: "Pure Audio Experience",
//     desc: "Immerse yourself in crystal-clear sound quality with advanced audio technology engineered to deliver rich, detailed, and powerful listening experiences.",
//     stats: "Hi-Res Audio Certified",
//   },
// ];

// export default function ProductShowcase() {
//   const [current, setCurrent] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrent((prev) =>
//         prev === products.length - 1 ? 0 : prev + 1
//       );
//     }, 5000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <section className="relative h-screen overflow-hidden bg-black">
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={current}
//           initial={{ opacity: 0, scale: 1.1 }}
//           animate={{ opacity: 1, scale: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 1 }}
//           className="absolute inset-0"
//         >
//           {/* Background Image */}
//           <img
//             src={products[current].image}
//             alt={products[current].title}
//             className="w-full h-full object-cover"
//           />

//           {/* Overlay */}
//           <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />

//           {/* Content */}
//           <div className="absolute inset-0 flex items-center">
//             <div className="container mx-auto px-6 lg:px-16">
//               <motion.div
//                 initial={{ y: 50, opacity: 0 }}
//                 animate={{ y: 0, opacity: 1 }}
//                 transition={{ delay: 0.3 }}
//                 className="max-w-3xl"
//               >
//                 <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400 font-medium mb-4">
//                   Premium Collection
//                 </span>

//                 <h2 className="text-cyan-400 text-lg md:text-2xl font-semibold mb-3">
//                   {products[current].subtitle}
//                 </h2>

//                 <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
//                   {products[current].title}
//                 </h1>

//                 <p className="text-gray-200 text-lg md:text-xl mt-6 leading-relaxed">
//                   {products[current].desc}
//                 </p>

//                 <div className="mt-4 text-cyan-400 font-semibold text-lg">
//                   {products[current].stats}
//                 </div>

//                 {/* Buttons */}
//                 <div className="flex flex-wrap gap-4 mt-8">
//                   <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-600 rounded-xl text-white font-semibold transition-all">
//                     Shop Now
//                   </button>

//                   <button className="px-8 py-4 border border-white/30 hover:bg-white/10 rounded-xl text-white font-semibold transition-all">
//                     Learn More
//                   </button>
//                 </div>

//                 {/* Statistics */}
//                 <div className="grid grid-cols-3 gap-6 mt-12 max-w-lg">
//                   <div>
//                     <h3 className="text-3xl font-bold text-white">
//                       50K+
//                     </h3>
//                     <p className="text-gray-300">
//                       Customers
//                     </p>
//                   </div>

//                   <div>
//                     <h3 className="text-3xl font-bold text-white">
//                       100+
//                     </h3>
//                     <p className="text-gray-300">
//                       Products
//                     </p>
//                   </div>

//                   <div>
//                     <h3 className="text-3xl font-bold text-white">
//                       24/7
//                     </h3>
//                     <p className="text-gray-300">
//                       Support
//                     </p>
//                   </div>
//                 </div>
//               </motion.div>
//             </div>
//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {/* Indicators */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
//         {products.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`h-3 rounded-full transition-all duration-300 ${
//               current === index
//                 ? "w-12 bg-cyan-500"
//                 : "w-3 bg-white/50"
//             }`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }

import React from 'react'

import ProductShowcase from '../product/ProductShowcase'

function HeroSection() {
  return (
    <div className='w-full'>
      <ProductShowcase/>
    </div>
  )
}

export default HeroSection
