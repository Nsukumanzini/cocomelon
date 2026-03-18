'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

type Category = 'All' | 'Classrooms' | 'Students' | 'Events';

const images: Array<{
  id: number;
  url: string;
  category: Exclude<Category, 'All'>;
  caption: string;
}> = [
  // Classrooms (17 images)
  { id: 1, url: '/images/gallery/classroom1.jpg', category: 'Classrooms', caption: 'Bright Learning Space' },
  { id: 2, url: '/images/gallery/classroom2.jpg', category: 'Classrooms', caption: 'Creative Corner' },
  { id: 3, url: '/images/gallery/classroom3.jpg', category: 'Classrooms', caption: 'Story Time Area' },
  { id: 4, url: '/images/gallery/classroom4.jpg', category: 'Classrooms', caption: 'Play-Based Learning' },
  { id: 5, url: '/images/gallery/classroom5.jpg', category: 'Classrooms', caption: 'Art Station' },
  { id: 6, url: '/images/gallery/classroom6.jpg', category: 'Classrooms', caption: 'Reading Nook' },
  { id: 7, url: '/images/gallery/classroom7.jpg', category: 'Classrooms', caption: 'Discovery Zone' },
  { id: 8, url: '/images/gallery/classroom8.jpg', category: 'Classrooms', caption: 'Group Activities' },
  { id: 9, url: '/images/gallery/classroom9.jpg', category: 'Classrooms', caption: 'Learning Together' },
  { id: 10, url: '/images/gallery/classroom10.jpg', category: 'Classrooms', caption: 'Colorful Classroom' },
  { id: 11, url: '/images/gallery/classroom11.jpg', category: 'Classrooms', caption: 'Educational Setup' },
  { id: 12, url: '/images/gallery/classroom12.jpg', category: 'Classrooms', caption: 'Activity Center' },
  { id: 13, url: '/images/gallery/classroom13.jpg', category: 'Classrooms', caption: 'Indoor Play' },
  { id: 14, url: '/images/gallery/classroom14.jpg', category: 'Classrooms', caption: 'Montessori Space' },
  { id: 15, url: '/images/gallery/classroom15.jpg', category: 'Classrooms', caption: 'Sensory Room' },
  { id: 16, url: '/images/gallery/classroom16.jpg', category: 'Classrooms', caption: 'Music Corner' },
  { id: 17, url: '/images/gallery/classroom17.jpg', category: 'Classrooms', caption: 'Building Blocks' },
  
  // Events (14 images)
  { id: 18, url: '/images/gallery/event1.jpg', category: 'Events', caption: 'School Celebration' },
  { id: 19, url: '/images/gallery/event2.jpg', category: 'Events', caption: 'Dress-Up Day' },
  { id: 20, url: '/images/gallery/event3.jpg', category: 'Events', caption: 'Performance Time' },
  { id: 21, url: '/images/gallery/event4.jpg', category: 'Events', caption: 'Sports Day' },
  { id: 22, url: '/images/gallery/event5.jpg', category: 'Events', caption: 'Cultural Festival' },
  { id: 23, url: '/images/gallery/event6.jpg', category: 'Events', caption: 'Art Exhibition' },
  { id: 24, url: '/images/gallery/event7.jpg', category: 'Events', caption: 'Music Show' },
  { id: 25, url: '/images/gallery/event8.jpg', category: 'Events', caption: 'Graduation Day' },
  { id: 26, url: '/images/gallery/event9.jpg', category: 'Events', caption: 'Family Day' },
  { id: 27, url: '/images/gallery/event10.jpg', category: 'Events', caption: 'Book Week' },
  { id: 28, url: '/images/gallery/event11.jpg', category: 'Events', caption: 'Harvest Festival' },
  { id: 29, url: '/images/gallery/event12.jpg', category: 'Events', caption: 'Heritage Day' },
  { id: 30, url: '/images/gallery/event13.jpg', category: 'Events', caption: 'End of Year Concert' },
  { id: 31, url: '/images/gallery/event14.jpg', category: 'Events', caption: 'Special Assembly' },
  
  // Students (16 images)
  { id: 32, url: '/images/gallery/student1.jpg', category: 'Students', caption: 'Happy Learners' },
  { id: 33, url: '/images/gallery/student2.jpg', category: 'Students', caption: 'Creative Play' },
  { id: 34, url: '/images/gallery/student3.jpg', category: 'Students', caption: 'Making Friends' },
  { id: 35, url: '/images/gallery/student4.jpg', category: 'Students', caption: 'Outdoor Fun' },
  { id: 36, url: '/images/gallery/student5.jpg', category: 'Students', caption: 'Art Time' },
  { id: 37, url: '/images/gallery/student6.jpg', category: 'Students', caption: 'Building Dreams' },
  { id: 38, url: '/images/gallery/student7.jpg', category: 'Students', caption: 'Reading Circle' },
  { id: 39, url: '/images/gallery/student8.jpg', category: 'Students', caption: 'Science Discovery' },
  { id: 40, url: '/images/gallery/student9.jpg', category: 'Students', caption: 'Music Lesson' },
  { id: 41, url: '/images/gallery/student10.jpg', category: 'Students', caption: 'Team Work' },
  { id: 42, url: '/images/gallery/student11.jpg', category: 'Students', caption: 'Playground Joy' },
  { id: 43, url: '/images/gallery/student12.jpg', category: 'Students', caption: 'Craft Activity' },
  { id: 44, url: '/images/gallery/student13.jpg', category: 'Students', caption: 'Nature Walk' },
  { id: 45, url: '/images/gallery/student14.jpg', category: 'Students', caption: 'Learning Together' },
  { id: 46, url: '/images/gallery/student15.jpg', category: 'Students', caption: 'Smiling Faces' },
  { id: 47, url: '/images/gallery/student16.jpg', category: 'Students', caption: 'Our Future Stars' },
];

export default function GalleryPage() {
  const filters: Category[] = ['All', 'Classrooms', 'Students', 'Events'];
  const [activeFilter, setActiveFilter] = useState<Category>('All');
  const [selectedImage, setSelectedImage] = useState<typeof images[number] | null>(null);

  const filtered = activeFilter === 'All' ? images : images.filter(i => i.category === activeFilter);

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-pink-50 to-teal-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-fredoka font-bold text-candy-purple">Our Happy Moments 📸</h1>
          <p className="mt-3 text-gray-600 font-nunito">Peek into our classrooms, playground adventures, and special events.</p>
        </div>

        {/* Filter Bar with Sliding Pill */}
        <div className="relative flex flex-wrap items-center justify-center gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="relative overflow-hidden rounded-full px-5 py-2 font-fredoka text-sm font-bold text-candy-purple bg-white shadow-sm hover:text-candy-pink transition-colors"
            >
              {activeFilter === f && (
                <motion.div
                  layoutId="activeFilterPill"
                  className="absolute inset-0 rounded-full bg-candy-pink/20"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{f}</span>
            </button>
          ))}
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((item) => (
            <div key={item.id} className="">
              <div
                className="group relative overflow-hidden rounded-2xl shadow-md cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="relative w-full h-auto">
                  <Image
                    src={item.url}
                    alt={`${item.caption} at Cocomelon Dyondzo Academy`}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-candy-pink/25 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-4">
                  <div className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-fredoka font-bold text-candy-purple shadow">
                    {item.caption}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-auto">
                <Image
                  src={selectedImage.url}
                  alt={`${selectedImage.caption} at Cocomelon Dyondzo Academy`}
                  width={1200}
                  height={800}
                  className="w-full h-auto rounded-2xl shadow-2xl object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-fredoka text-lg font-bold text-white">{selectedImage.caption}</span>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 font-fredoka font-bold text-candy-purple hover:bg-white"
                >
                  <X className="h-4 w-4" />
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
