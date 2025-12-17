'use client';
import { motion } from 'framer-motion';
import ExperienceCard from '@/app/components/ui/pages/Experience/ExperienceCard';

type Props = Record<string, unknown>;

export default function Experience({}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      transition={{
        duration: 1.5,
      }}
      whileInView={{
        opacity: 1,
      }}
      className="max-w-7xl mx-auto min-h-screen relative overflow-hidden flex-col text-left md:flex-row px-10 justify-evenly items-center w-full"
    >
      <h3 className="text-center">Experience</h3>
      <div className="flex flex-row overflow-x-scroll space-x-5 p-10 snap-x snap-mandatory">
        <ExperienceCard />
        <ExperienceCard />
        <ExperienceCard />
        <ExperienceCard />
      </div>
    </motion.div>
  );
}
