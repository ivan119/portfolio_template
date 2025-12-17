import { motion } from 'framer-motion';
import Image from 'next/image';

type Props = Record<string, unknown>;

export default function ExperienceCard({}: Props) {
  return (
    <article className="flex flex-col rounded-lg items-center space-y-7 shrink-0 w-[500px] md:w-[600px] xl:w-[900px] snap-center bg-[#292929] cursor-pointer transition-opacity duration-300 ease-linear p-10 opacity-40 hover:opacity-100">
      <motion.div
        initial={{
          y: -100,
          opacity: 0,
        }}
        transition={{ duration: 1.2 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <Image
          className="relative rounded-full mx-auto object-cover w-32 h-32 xl:w-[400px] xl:h-[400px] object-center"
          src="https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?cs=srgb&dl=pexels-sulimansallehi-1704488.jpg&fm=jpg"
          priority={true}
          width={200}
          height={400}
          alt="avatar"
        />
      </motion.div>
      <div className="px-0 md:px-10">
        <h4 className="text-4xl font-light"> Main Title</h4>
        <p className="text-2xl mt-1 font-bold">SubTitle</p>
        <div className="flex space-x-2 my-2">Stacks</div>
        <p>Dates</p>
        <ul className="list-disc space-y-4 ml-5 text-lg">
          <li>Test</li>
          <li>2</li>
          <li>3</li>
          <li>4</li>
          <li>5</li>
        </ul>
      </div>
    </article>
  );
}
