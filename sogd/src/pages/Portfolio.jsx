import React from 'react';
import { motion } from 'framer-motion';

import f1 from "../assets/f1.png";
import f2 from "../assets/f2.png";
import f3 from "../assets/f3.png";
import f4 from "../assets/f4.png";
import f5 from "../assets/f5.png";

// Массив из 5 элементов
const cards = [f1, f2, f3, f4, f5];

export default function PortfolioPage() {
  return (
    <main className="w-full min-h-screen  py-16 px-[5%] md:px-[10%] xl:px-[17%] flex flex-col gap-12">
      
      {/* Заголовок страницы */}
      <div className="flex flex-col gap-2">
        <motion.p 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-blue-500 text-xs font-mono uppercase tracking-widest font-semibold"
        >
          Архив работ
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-slate-900 font-bold tracking-tighter text-4xl md:text-5xl xl:text-6xl"
        >
          Галерея проектов
        </motion.h1>
      </div>

      {/* Bento Grid */}
      <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[200px] md:auto-rows-[240px]">
        {cards.map((img, i) => {
          // Так как в массиве теперь 5 элементов, главной (синей) будет только первая карточка
          const isMainCard = i === 0;
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: [0.215, 0.610, 0.355, 1] }}
              whileHover={{ y: -6 }}
              viewport={{ once: true }}
              className={`
                relative rounded-[2rem] p-6 cursor-pointer overflow-hidden group
                flex items-center justify-center transition-colors duration-300
                ${isMainCard 
                  ? "col-span-2 row-span-2 md:col-span-2 md:row-span-2 bg-blue-500 shadow-xl shadow-blue-500/10" 
                  : "bg-white border border-slate-200/80 shadow-sm hover:border-blue-500/50"
                }
                ${i === 1 ? "col-span-1 row-span-1 md:col-span-2 md:row-span-1" : ""}
                ${i === 2 || i === 3 ? "col-span-1 row-span-2 md:col-span-1 md:row-span-2" : ""}
                ${i === 4 ? "col-span-1 row-span-1 md:col-span-2 md:row-span-1" : ""}
              `}
            >
              {/* Внутренний контейнер для картинки */}
             {/* Внутренний контейнер для картинки */}
<div className="w-full h-full flex items-center justify-center p-4">
  <motion.img
    src={img}
    alt=""
    className="max-w-[90%] max-h-[90%] object-contain transition-transform duration-500 group-hover:scale-[1.05] drop-shadow-md"
  />
</div>

              {/* Легкий блик для синих главных карточек */}
              {isMainCard && (
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              )}
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}