
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ShieldCheck,
  Award,
  Users,
  Bike,
  Wrench,
  Settings,
  Cog,
} from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const About = () => {
  return (
    <section className="about section-padding" id="about">
      <div className="container about-grid">

        {/* ABOUT IMAGE AND ANIMATED TOOLS */}
        <motion.div
          className="about-visual"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            className="about-image"
            whileHover={{ scale: 1.035 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=85"
              alt="Motorcycle and two-wheeler mechanical components"
            />
          </motion.div>

          {/* QUALITY BADGE */}
          <motion.div
            className="about-badge"
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Bike size={27} />
            <span>
              QUALITY
              <strong>MATTERS</strong>
            </span>
          </motion.div>

          <div className="about-decoration"></div>

          {/* FLOATING ROTATING GEAR */}
          <motion.div
            className="about-floating-tool tool-one"
            animate={{
              y: [0, -22, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Settings size={48} />
          </motion.div>

          {/* FLOATING WRENCH */}
          <motion.div
            className="about-floating-tool tool-two"
            animate={{
              y: [0, 18, 0],
              x: [0, 12, 0],
              rotate: [0, 25, -15, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Wrench size={42} />
          </motion.div>

          {/* SMALL ROTATING GEAR */}
          <motion.div
            className="about-floating-tool tool-three"
            animate={{
              y: [0, -16, 0],
              rotate: [0, -360],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Cog size={36} />
          </motion.div>

          {/* FLOATING MECHANICAL SPARKS */}
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <motion.span
              key={item}
              className="about-spark"
              style={{
                left: `${15 + item * 13}%`,
                top: `${20 + (item % 3) * 25}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 0.5],
                y: [0, -25, -45],
              }}
              transition={{
                duration: 3 + item * 0.4,
                repeat: Infinity,
                delay: item * 0.5,
              }}
            />
          ))}
        </motion.div>

        {/* ABOUT CONTENT */}
        <motion.div
          className="about-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.18 },
            },
          }}
        >
          <motion.span className="section-label" variants={reveal}>
            ABOUT OUR BUSINESS
          </motion.span>

          <motion.h2 variants={reveal}>
            Keeping Every
            <span> Ride Moving.</span>
          </motion.h2>

          <motion.p className="about-description" variants={reveal}>
            Avinash Auto Enterprises is your destination for
            two-wheeler spare parts, mechanical components,
            engine oils and accessories. We focus on helping
            riders find the essential products their bikes
            and scooters need.
          </motion.p>

          <motion.div className="about-points" variants={reveal}>
            <motion.div whileHover={{ x: 10 }}>
              <ShieldCheck size={23} />
              <span>
                <strong>Quality Focus</strong>
                <small>Parts for everyday riding needs</small>
              </span>
            </motion.div>

            <motion.div whileHover={{ x: 10 }}>
              <Award size={23} />
              <span>
                <strong>Product Variety</strong>
                <small>Spare parts and engine oils</small>
              </span>
            </motion.div>

            <motion.div whileHover={{ x: 10 }}>
              <Users size={23} />
              <span>
                <strong>Customer Support</strong>
                <small>Assistance with product enquiries</small>
              </span>
            </motion.div>
          </motion.div>

          <motion.a
            href="#contact"
            className="text-link"
            variants={reveal}
            whileHover={{ x: 8 }}
          >
            Get in Touch <ArrowUpRight size={18} />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
