"use client"; 
import { motion } from "framer-motion";

export default function CarmellaDemo() {
  const menuItems = [
    { name: "The 'Killer' Bread", price: "$11.00", desc: "Signature garlic-toasted ciabatta with Macri family secrets." },
    { name: "Grandma's Pizza", price: "$18.00", desc: "Thin-crust masterpiece with fresh mozzarella and basil." },
    { name: "Homemade Gnocchi", price: "$23.00", desc: "Potato and ricotta gnocchi made in-house daily." }
  ];

  return (
    <main className="min-h-screen bg-stone-50 text-stone-900 overflow-x-hidden">
      {/* Hero Section with Fade-In */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="py-24 px-6 text-center bg-red-900 text-white"
      >
        <h1 className="text-6xl font-serif font-bold mb-4 tracking-tight">Carmella’s</h1>
        <p className="text-xl opacity-90 italic">Altamonte's Favorite Italian Kitchen since 1980.</p>
      </motion.section>

      {/* Menu Section with Staggered Hover Effects */}
      <section className="max-w-4xl mx-auto py-20 px-6">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl font-bold mb-12 text-center border-b pb-4 border-stone-300"
        >
          Chef's Recommendations
        </motion.h2>
        
        <div className="space-y-6">
          {menuItems.map((item, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02, x: 10 }}
              className="flex justify-between items-start p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all cursor-pointer border-l-4 border-transparent hover:border-red-800"
            >
              <div>
                <h3 className="text-xl font-bold text-red-800">{item.name}</h3>
                <p className="text-stone-600 mt-1">{item.desc}</p>
              </div>
              <span className="font-bold text-lg text-red-900">{item.price}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animated Reservation Card */}
      <motion.section 
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className="bg-stone-200 py-20 px-6"
      >
        <div className="max-w-2xl mx-auto bg-white p-10 rounded-4xl shadow-xl text-center">
          <h2 className="text-3xl font-bold text-red-900 mb-6">Experience Carmella's</h2>
          <button className="w-full bg-red-900 text-white font-bold py-4 rounded-xl hover:bg-red-800 transition-colors shadow-lg shadow-red-900/20">
            Request a Table
          </button>
        </div>
      </motion.section>
    </main>
  );
}
