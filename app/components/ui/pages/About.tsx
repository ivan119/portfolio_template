"use client";
import { motion } from "framer-motion";

type Props = Record<string, unknown>;
export default  function About({}: Props) {
    return (
        <div className="flex flex-col relative h-screen text-center md:text-left max-w-7xl px-10 justify-evenly mx-auto items-center">
            <h3 className="absolute top-24 uppercase tracking-[20px] text-gray-500 text-2xl">
                About
            </h3>
            <motion.img
                initial={{
                    x: -200
                }}
                whileInView={{x:0}}
                src="https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?cs=srgb&dl=pexels-sulimansallehi-1704488.jpg&fm=jpg"
                className="max-h-[639px] mt-24"

            />
        </div>
    )
}