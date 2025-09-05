import React from 'react';
import { motion } from 'framer-motion';
import { FiGlobe, FiShield, FiTrendingUp, FiAward, FiCpu } from 'react-icons/fi';
import { FaJournalWhills } from 'react-icons/fa';

// A reusable card component for our "Advantage" section
const AdvantageCard = ({ icon, title, children }) => (
  <motion.div
    className="bg-white p-6 rounded-lg shadow-lg"
    whileHover={{ y: -10, scale: 1.05, shadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
    transition={{ type: 'spring', stiffness: 300 }}
  >
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 text-indigo-600 mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{children}</p>
  </motion.div>
);

// A component for the timeline story
const TimelineItem = ({ year, title, description, last = false }) => (
  <motion.div
    className="relative pl-8"
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.6 }}
  >
    {/* The vertical line */}
    {!last && <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-indigo-200"></div>}
    {/* The dot */}
    <div className="absolute left-[-6px] top-2 h-4 w-4 rounded-full bg-indigo-600 border-4 border-white"></div>
    <p className="text-sm font-semibold text-indigo-600 mb-1">{year}</p>
    <h4 className="font-bold text-gray-800">{title}</h4>
    <p className="text-gray-500 text-sm mt-1">{description}</p>
  </motion.div>
);


export default function AboutUsPage() {
  const headline = "The Future of Property Auctions.";
  const subHeadline = "Seamlessly. Securely. Successfully.";

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* 1. Hero Section */}
      <div className="relative text-center py-32 px-4 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-dots-pattern opacity-10"></div>
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tighter"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.05 },
            },
          }}
        >
          {headline.split("").map((char, index) => (
            <motion.span key={index} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              {char}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="mt-4 text-xl text-indigo-600 font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          {subHeadline}
        </motion.p>
      </div>


      <div className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-3xl font-bold text-gray-800 mb-12">Our Journey</h2>
          <div className="space-y-12">
            <TimelineItem
              year="2020"
              title="The Idea is Born"
              description="A team of real estate vets and tech pioneers saw a need for innovation."
            />
            <TimelineItem
              year="2022"
              title="First Global Auction"
              description="We launched our platform, connecting buyers and sellers across continents."
            />
            <TimelineItem
              year="Today"
              title="The Industry Standard"
              description="Setting the benchmark for transparency, security, and success in digital auctions."
              last={true}
            />
          </div>
        </div>
      </div>


      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl mx-auto lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-600">The ProAuctions Advantage</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need for a winning bid.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <AdvantageCard icon={<FiGlobe size={28} />} title="Global Reach">
                Access an exclusive portfolio of properties from the world's most sought-after markets.
              </AdvantageCard>
              <AdvantageCard icon={<FiAward size={28} />} title="Unwavering Transparency">
                Experience a fair, open process with crystal-clear rules and real-time bidding data.
              </AdvantageCard>
              <AdvantageCard icon={<FiShield size={28} />} title="Fortress-Grade Security">
                State-of-the-art encryption and security protocols safeguard your data and investments.
              </AdvantageCard>
            </div>
          </div>
        </div>
      </div>
      

    </div>


  );
  
}  
