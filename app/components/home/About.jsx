'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, Award, Users } from 'lucide-react';
import { aboutContent } from '@/app/data/global';

const icons = { Heart, Award, Users };

const BLOCK_CLASSES = [
  'text-xl lg:text-2xl text-gray-700 leading-relaxed',
  'text-lg text-gray-600 leading-relaxed',
  'text-lg text-gray-600 leading-relaxed',
  'text-lg text-gray-700 leading-relaxed'
];

function renderRich(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-gray-900">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-100/40 via-white to-blue-50/50 blur-3xl"
        animate={{ opacity: [0.6, 0.8, 0.6], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative container  mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-12 lg:gap-24 items-center"
        >
          <div className="relative aspect-[61/100] w-full max-w-[380px] mx-auto lg:mx-0 rounded-3xl overflow-hidden bg-gray-100 ring-1 ring-gray-900/10 shadow-sm">
            <Image
              src="/about-nettoyage-canape.jpeg"
              alt="Technicien nettoyant un canapé mauve à la brosseuse, à domicile"
              fill
              sizes="(min-width: 1024px) 380px, 90vw"
              className="object-cover"
            />
          </div>

          <div className="max-w-[38rem] mx-auto text-center lg:text-left">
            <h2 id="about-title" className="text-3xl md:text-4xl font-bold text-gray-900">
              {aboutContent.intro.title}
            </h2>
            <div className="mt-6 space-y-5">
              {aboutContent.intro.blocks.map((block, index) => (
                <p key={index} className={BLOCK_CLASSES[index] ?? BLOCK_CLASSES[BLOCK_CLASSES.length - 1]}>
                  {renderRich(block)}
                </p>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}