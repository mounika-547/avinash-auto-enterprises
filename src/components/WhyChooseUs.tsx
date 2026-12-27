
import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  Users,
  Headphones,
  ArrowUpRight,
  Settings,
  Cog,
  Wrench,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Quality Focus",
    description:
      "We focus on providing useful two-wheeler products for everyday riding and maintenance needs.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Product Variety",
    description:
      "Explore spare parts, mechanical components, engine oils and accessories for bikes and scooters.",
    icon: BadgeCheck,
  },
  {
    number: "03",
    title: "Customer Support",
    description:
      "Get assistance when enquiring about the products and components you need.",
    icon: Users,
  },
  {
    number: "04",
    title: "Easy Enquiry",
    description:
      "Contact us directly to ask about product availability and requirements.",
    icon: Headphones,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-us section-padding" id="why-us">
      <div className="container">

        {/* FLOATING MECHANICAL ELEMENTS */}
        <div className="why-mechanical">
          <motion.div
            className="why-gear why-gear-one"
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Settings size={135} />
          </motion.div>

          <motion.div
            className="why-gear why-gear-two"
            animate={{ rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Cog size={90} />
          </motion.div>

          <motion.div
            className="why-wrench"
            animate={{
              y: [0, -15, 0],
              rotate: [-10, 10, -10],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Wrench size={48} />
          </motion.div>
        </div>

        {/* HEADING */}
        <motion.div
          className="why-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">
            WHY AVINASH AUTO ENTERPRISES
          </span>

          <h2>
            The Right Parts.
            <span> The Right Support.</span>
          </h2>
        </motion.div>

        {/* FEATURE CARDS */}
        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                className="feature-card"
                key={feature.number}
                initial={{ opacity: 0, y: 50, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.025,
                  transition: { duration: 0.3 },
                }}
              >
                {/* CARD ROTATION EFFECT */}
                <motion.div
                  className="feature-orbit"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <div className="feature-number">
                  {feature.number}
                </div>

                <motion.div
                  className="feature-icon"
                  animate={{
                    y: [0, -7, 0],
                    rotate: [0, 3, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                  whileHover={{
                    scale: 1.2,
                    rotate: 15,
                  }}
                >
                  <Icon size={31} />
                </motion.div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <motion.a
                  href="#contact"
                  className="feature-link"
                  whileHover={{ x: 8 }}
                >
                  Learn More <ArrowUpRight size={16} />
                </motion.a>

                {/* MOVING LIGHT */}
                <motion.div
                  className="feature-light"
                  animate={{ x: ["-120%", "220%"] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "linear",
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
