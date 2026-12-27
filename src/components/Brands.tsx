
import { motion } from "framer-motion";
import {
  Award,
  ShieldCheck,
  BadgeCheck,
  ArrowUpRight,
  Settings,
  Cog,
  Droplets,
} from "lucide-react";

const brands = [
  {
    name: "Trusted Quality",
    description: "A focus on dependable products for two-wheelers.",
    icon: ShieldCheck,
    number: "01",
  },
  {
    name: "Engine Oil Range",
    description: "Lubricants for motorcycle and scooter engines.",
    icon: Award,
    number: "02",
  },
  {
    name: "Spare Parts",
    description: "Essential components for two-wheeler maintenance.",
    icon: BadgeCheck,
    number: "03",
  },
];

const Brands = () => {
  return (
    <section className="brands section-padding" id="brands">
      <div className="container">

        {/* FLOATING MECHANICAL BACKGROUND */}
        <div className="brands-mechanical">
          <motion.div
            className="brands-gear gear-left"
            animate={{ rotate: 360 }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Settings size={125} />
          </motion.div>

          <motion.div
            className="brands-gear gear-right"
            animate={{ rotate: -360 }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Cog size={85} />
          </motion.div>

          <motion.div
            className="brands-oil-drop"
            animate={{
              y: [0, -25, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Droplets size={42} />
          </motion.div>
        </div>

        {/* SECTION HEADING */}
        <motion.div
          className="brands-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">
            QUALITY & RELIABILITY
          </span>

          <h2>
            Products You Can
            <span> Count On.</span>
          </h2>

          <p>
            Explore our two-wheeler product range and contact
            us for availability and brand-specific enquiries.
          </p>
        </motion.div>

        {/* ANIMATED CARDS */}
        <div className="brands-grid">
          {brands.map((brand, index) => {
            const Icon = brand.icon;

            return (
              <motion.div
                className="brand-card"
                key={brand.number}
                initial={{ opacity: 0, y: 45, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.18,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.025,
                  transition: { duration: 0.3 },
                }}
              >
                {/* ROTATING CARD RING */}
                <motion.div
                  className="brand-card-ring"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <div className="brand-icon">
                  <motion.div
                    animate={{
                      y: [0, -5, 0],
                    }}
                    whileHover={{
                      rotate: 20,
                      scale: 1.2,
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Icon size={34} />
                  </motion.div>
                </div>

                <span className="brand-number">
                  {brand.number}
                </span>

                <h3>{brand.name}</h3>

                <p>{brand.description}</p>

                <motion.a
                  href="#contact"
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  Enquire Now <ArrowUpRight size={16} />
                </motion.a>

                {/* GOLD LIGHT EFFECT */}
                <motion.div
                  className="brand-light"
                  animate={{
                    x: ["-120%", "220%"],
                  }}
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

export default Brands;
