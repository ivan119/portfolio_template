"use client";
import { motion } from "framer-motion";

type Props = Record<string, unknown>;
export default  function About({}: Props) {
    return (
        <motion.div
            initial={{
                opacity: 0,
            }}
            transition={{
                duration: 1,
            }}
            whileInView={{
                opacity: 1,
            }}
            className="flex flex-col relative h-screen text-center md:text-left max-w-7xl px-10 justify-evenly mx-auto items-center">
            <h3 className=" top-24 uppercase tracking-[20px] text-gray-500 text-2xl">
                About
            </h3>
            <motion.img
                initial={{
                    x: -200
                }}
                transition={{
                    duration: 0.369
                }}
                whileInView={{x:0}}
                src="https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg?cs=srgb&dl=pexels-sulimansallehi-1704488.jpg&fm=jpg"
                className="max-h-[639px] flex-shring-0"
            />
            <div className="space-y-10 px-0 md:px-10">
                <h4 className="text-4xl font-semibold">
                    Here is a <span className="underline decoration-emerald-50">little</span> background
                </h4>
                <p className="text-base"    >
                    ...TBA
                </p>
            </div>
        </motion.div>
    )
}