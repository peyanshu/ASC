import React from 'react';
import { motion } from 'framer-motion';
import { Carousel } from './Carousel';
import { 
  Monitor, 
  HardDrive, 
  Cpu, 
  Battery, 
  Keyboard, 
  MousePointer, 
  Wifi, 
  Shield 
} from 'lucide-react';

export const Services: React.FC = () => {
  const services = [
    {
      icon: Monitor,
      title: 'Screen Repair',
      description: 'LCD, LED, and OLED screen replacements',
      price: 'From 890/-9691',
      features: ['Cracked screen repair', 'Dead pixel fixes', 'Backlight issues', 'Color calibration']
    },
    {
      icon: HardDrive,
      title: 'Storage Solutions',
      description: 'SSD upgrades and data recovery',
      price: 'From 690/-9691',
      features: ['HDD to SSD upgrade', 'Data recovery', 'Storage expansion', 'Performance boost']
    },
    {
      icon: Cpu,
      title: 'Performance Upgrade',
      description: 'RAM and processor optimization',
      price: 'From 490/-9691',
      features: ['Memory upgrade', 'Thermal paste', 'Cleaning service', 'Speed optimization']
    },
    {
      icon: Battery,
      title: 'Battery Replacement',
      description: 'New battery installation',
      price: 'From 790/-9691',
      features: ['OEM batteries', 'Power calibration', 'Health testing', '1-year warranty']
    },
    {
      icon: Keyboard,
      title: 'Keyboard Repair',
      description: 'Key replacement and mechanism fixes',
      price: 'From 390/-9691',
      features: ['Individual keys', 'Full keyboard', 'Backlight repair', 'Mechanism fixes']
    },
    {
      icon: Wifi,
      title: 'Connectivity Issues',
      description: 'Network and Bluetooth repairs',
      price: 'From 590/-9691',
      features: ['WiFi card replacement', 'Driver updates', 'Antenna repair', 'Port cleaning']
    }
  ];

  const serviceCards = services.map((service, index) => ({
    id: index,
    content: (
      <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg h-full border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <service.icon className="w-12 h-12 text-blue-600 dark:text-blue-400" />
          <span className="text-2xl font-bold text-red-600 dark:text-red-400">{service.price}</span>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{service.description}</p>
        <ul className="space-y-2">
          {service.features.map((feature, idx) => (
            <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
              <Shield className="w-4 h-4 text-green-600 dark:text-green-400 mr-2" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    )
  }));

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Repair Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-red-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Professional laptop repair services with industry-leading expertise and guaranteed results
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Carousel items={serviceCards} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center space-x-4 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl">
            <Shield className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">All Repairs Include</h3>
              <p className="text-gray-600 dark:text-gray-300">Free diagnosis • 1-year warranty • 30-day guarantee</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};