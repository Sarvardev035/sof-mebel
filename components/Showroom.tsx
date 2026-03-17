"use client";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./ui/ImageWithFallBack";
import { useState } from "react";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";

const INITIAL_COUNT = 16;

const galleryImages = [
  { id: 1, url: "/pic/91.jpg" },
  { id: 2, url: "/pic/92.jpg" },
  { id: 3, url: "/pic/93.png" },
  { id: 4, url: "/pic/94.png" },
  { id: 5, url: "/pic/95.jpg" },
  { id: 6, url: "/pic/96.jpg" },
  { id: 7, url: "/pic/97.png" },
  { id: 8, url: "/pic/98.png" },
  { id: 9, url: "/pic/99.png" },
  { id: 10, url: "/pic/100.png" },
  { id: 11, url: "/pic/101.jpg" },
  { id: 12, url: "/pic/102.jpg" },
  { id: 13, url: "/pic/103.png" },
  { id: 14, url: "/pic/104.png" },
  { id: 15, url: "/pic/105.png" },
  { id: 16, url: "/pic/106.png" },
  { id: 17, url: "/pic/107.png" },
  { id: 18, url: "/pic/108.png" },
  { id: 19, url: "/pic/109.jpg" },
  { id: 20, url: "/pic/110.jpg" },
  { id: 21, url: "/pic/111.png" },
  { id: 22, url: "/pic/112.png" },
  { id: 23, url: "/pic/113.jpg" },
  { id: 24, url: "/pic/114.jpg" },
  { id: 25, url: "/pic/115.jpg" },
  { id: 26, url: "/pic/116.jpg" },
  { id: 27, url: "/pic/117.jpg" },
  { id: 28, url: "/pic/118.jpg" },
  { id: 29, url: "/pic/119.jpg" },
  { id: 30, url: "/pic/120.jpg" },
];

export function Showroom() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleImages = showAll
    ? galleryImages
    : galleryImages.slice(0, INITIAL_COUNT);

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const handlePrev = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        (selectedImage - 1 + galleryImages.length) % galleryImages.length
      );
    }
  };

  return (
    <div className='relative w-full py-24 lg:py-32 bg-white'>
      <div className='absolute bottom-0 left-0 w-[700px] h-[700px] opacity-5 pointer-events-none'>
        <div
          className='w-full h-full rounded-full blur-[100px]'
          style={{
            background: "radial-gradient(circle, #C6A969 0%, transparent 70%)",
          }}
        />
      </div>

      <div className='relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12'>
        <div className='text-center mb-16 lg:mb-20'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='inline-block px-4 py-2 rounded-full mb-6 bg-goldAccent/10 border border-goldAccent/30'
          >
            <span className='text-sm tracking-wide text-goldAccent'>
              Tashrif buyuring
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className='text-4xl lg:text-5xl xl:text-6xl mb-6 tracking-tight font-serif text-greenDeep font-light -tracking-[0.02em]'
          >
            Bizning Hashamatli
            <span className='block mt-2 text-goldAccent font-normal'>
              Ko‘rgazma Zalimiz
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='text-lg max-w-2xl mx-auto text-greenDeep/60'
          >
            Nafis hashamat olamiga qadam qo‘ying. Did bilan saralangan
            kolleksiyalarimizni chiroyli bezatilgan makonlarda his eting.
          </motion.p>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 mb-8'>
          <AnimatePresence>
            {visibleImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.7,
                  delay: 0.08 * (index % INITIAL_COUNT),
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                layout
                className='group relative cursor-pointer overflow-hidden rounded-2xl'
                onClick={() => setSelectedImage(index)}
              >
                <div className='relative w-full aspect-[4/3]'>
                  <ImageWithFallback
                    src={image.url}
                    alt={`Katalog ${image.id}`}
                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                  />

                  <div className='absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300' />

                  <div className='absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 bg-goldAccent/90'>
                    <ZoomIn className='w-5 h-5 text-greenDeep' />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {!showAll && galleryImages.length > INITIAL_COUNT && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className='flex justify-center mb-16'
          >
            <button
              onClick={() => setShowAll(true)}
              className='group relative px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 hover:scale-105 bg-greenDeep text-white hover:bg-greenDeep/90 border border-goldAccent/30 hover:border-goldAccent/60'
            >
              <span className='flex items-center gap-2'>
                Ko&apos;proq ko&apos;rsatish
                <span className='text-goldAccent'>
                  (+{galleryImages.length - INITIAL_COUNT})
                </span>
              </span>
            </button>
          </motion.div>
        )}

        {showAll && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='flex justify-center mb-16'
          >
            <button
              onClick={() => setShowAll(false)}
              className='px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 hover:scale-105 bg-greenDeep/10 text-greenDeep hover:bg-greenDeep/20 border border-greenDeep/20'
            >
              Kamroq ko&apos;rsatish
            </button>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className='grid md:grid-cols-3 gap-8'
        >
          {[
            {
              title: "Manzil",
              details: [
                "Amir Temur ko‘chasi, 12-uy",
                "Toshkent shahri, 100000",
                "O‘zbekiston",
              ],
            },
            {
              title: "Ish Vaqti",
              details: [
                "Dushanba - Juma: 9:00 - 19:00",
                "Shanba: 10:00 - 18:00",
                "Yakshanba: 12:00 - 17:00",
              ],
            },
            {
              title: "Bog‘lanish",
              details: [
                "Telefon: +998 (90) 123-45-67",
                "Email: showroom@sofmebel.uz",
                "Uchrashuvni band qilish",
              ],
            },
          ].map(info => (
            <div
              key={info.title}
              className='p-8 rounded-2xl bg-greenDeep/5 border border-greenDeep/10'
            >
              <h3 className='text-xl mb-4 text-goldAccent font-medium'>
                {info.title}
              </h3>
              <div className='space-y-2'>
                {info.details.map((detail, i) => (
                  <p key={i} className='text-sm text-greenDeep/70'>
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-greenDeep/95'
            onClick={() => setSelectedImage(null)}
          >
            <button
              className='absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 bg-goldAccent/20 border border-goldAccent/40 text-goldAccent'
              onClick={() => setSelectedImage(null)}
            >
              <X className='w-6 h-6' />
            </button>

            <button
              className='absolute left-6 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 bg-goldAccent/20 border border-goldAccent/40 text-goldAccent'
              onClick={e => {
                e.stopPropagation();
                handlePrev();
              }}
            >
              <ChevronLeft className='w-6 h-6' />
            </button>

            <button
              className='absolute right-6 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 bg-goldAccent/20 border border-goldAccent/40 text-goldAccent'
              onClick={e => {
                e.stopPropagation();
                handleNext();
              }}
            >
              <ChevronRight className='w-6 h-6' />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className='relative max-w-6xl max-h-[90vh] w-full'
              onClick={e => e.stopPropagation()}
            >
              <img
                src={galleryImages[selectedImage].url}
                alt={`Katalog ${galleryImages[selectedImage].id}`}
                className='w-full h-full object-contain rounded-2xl'
              />
              <div className='absolute bottom-0 left-0 right-0 p-6 rounded-b-2xl bg-gradient-to-t from-greenDeep/90 to-transparent'>
                <div className='text-2xl text-white'>
                  Katalog #{galleryImages[selectedImage].id}
                </div>
              </div>
            </motion.div>

            <div className='absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm bg-goldAccent/20 border border-goldAccent/40 text-goldAccent'>
              {selectedImage + 1} / {galleryImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
