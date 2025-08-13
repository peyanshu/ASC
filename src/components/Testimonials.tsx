import React from 'react';
import { motion } from 'framer-motion';
import { Carousel } from './Carousel';
import { Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Graphic Designer',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'My MacBook was completely dead, but TechLocomotive brought it back to life in just 2 hours! Their expertise is unmatched.',
      rating: 5
    },
    {
      name: 'Mike Chen',
      role: 'Software Developer',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'Best laptop repair service in town. They upgraded my RAM and SSD, now my laptop runs like new. Highly recommended!',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      role: 'Marketing Manager',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'Professional service and fair pricing. They explained everything clearly and delivered exactly what they promised.',
      rating: 5
    },
    {
      name: 'David Thompson',
      role: 'Student',
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      content: 'Saved my semester! They recovered all my thesis data from a crashed hard drive. Forever grateful for their expertise.',
      rating: 5
    }
  ];

  const testimonialCards = testimonials.map((testimonial, index) => ({
    id: index,
    content: (
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg h-full border border-gray-200 dark:border-gray-700 flex flex-col justify-center">
        <div className="flex items-center mb-6">
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-16 h-16 rounded-full object-cover mr-4"
          />
          <div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
            <p className="text-gray-600 dark:text-gray-400">{testimonial.role}</p>
          </div>
        </div>
        <div className="flex mb-4">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
          ))}
        </div>
        <p className="text-gray-700 dark:text-gray-300 text-lg italic leading-relaxed">
          "{testimonial.content}"
        </p>
      </div>
    )
  }));

  return (
    <section id="testimonials" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Customers Say
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-red-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it - hear from satisfied customers who trust us with their devices
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Carousel items={testimonialCards} />
        </motion.div>
      </div>
    </section>
  );
};