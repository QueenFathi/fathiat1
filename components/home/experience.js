import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import LiIcon from "@/components/LiIcon";
import AnimatedSection from "../AnimatedSection";

const Details = ({ position, company, companyLink, time, address, work }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 mx-auto flex flex-col items-start justify-between text-justify me-0 w-[85%] md:w-[90%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <h3 className="capitalize font-bold sm:text-2xl text-xl text-secondary">
          {position}{" "}
          <a
            className="capitalize text-accent"
            href={companyLink}
            target={"_blank"}
          >
            @{company}
          </a>
        </h3>
        <span className="capitalize font-medium">
          {time} | {address}
        </span>
        <p className="font-medium w-full text-secondary"> {work}</p>
      </motion.div>
    </li>
  );
};

const Experience = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2 className="text-4xl sm:text-5xl text-center font-heading font-bold mb-16">
            Experience
          </h2>
        </AnimatedSection>

        <div ref={ref} className="relative">
          <motion.div
            className="absolute top-0 w-0.5 md:w-1 left-8 md:left-10 h-full bg-accent shadow shadow-3xl shadow-accent origin-top"
            style={{ scaleY: scrollYProgress }}
          />

          <ul className="w-full flex flex-col flex-end items-start justify-between">
            {/* <Details
              position="NYSC Intern"
              company="Smartrate Global Concept"
              time="2025 - Present"
              address="Mobil, Ring Road, Ibadan"
              companyLink="#"
              work="Led the design and development of the school’s website, enhancing visibility and access to academic resources."
            />
            
            <Details
              position="Frontend Developer"
              company="TMM Secondary School"
              time="2024 - 2025"
              address="Area 1, Academy, Ibadan, Oyo State"
              companyLink="#"
              work="Led the design and development of the school’s website, enhancing visibility and access to academic resources."
            /> */}

            <Details
              position="Frontend Developer"
              company="ByteStart"
              time="2024 - 2025"
              address=""
              companyLink="#"
              work="At ByteStart, I serve as a frontend developer, where I play a crucial role in developing and implementing cutting-edge web solutions. My responsibilities include developing responsive and high-performance websites and applications using technologies such as HTML, CSS, JavaScript and React. I collaborate closely with cross-functional teams to ensure our projects meet the highest standards of functionality and user experience. My work is driven by a passion for continuous learning and innovation, always striving to push the boundaries of what's possible in web development."
            />

            <Details
              position="Intern"
              company="Jethro Software Limited"
              time="Mar 2023 - Sep 2023"
              address="21, Ladoke Akintola Street, Bodija, Ibadan."
              companyLink="https://www.jethroltd.com"
              work="At Jethro, working as an entry level frontend developer, I developed organizational skills through managing multiple tasks simultaneously while adhering to strict deadlines, increasing the general workflow office.	Assisted in developing responsive and interactive web applications using React, Next.js and Tailwind CSS. Gained experience in SEO best Practices, enhancing the visibility of web applications. Participated in team projects, demonstrating an ability to work collaboratively and effectively."
            />
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
