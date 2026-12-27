
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Bike,
  Settings,
  Wrench,
  Cog,
} from "lucide-react";

const floatingTransition = {
  duration: 5,
  repeat: Infinity,
  repeatType: "reverse" as const,
  ease: "easeInOut" as const,
};

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      {/* Animated background particles */}
      <div className="hero-particles">
        {Array.from({ length: 18 }).map((_, index) => (
          <span
            key={index}
            className="particle"
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 53) % 100}%`,
              animationDelay: `${(index % 6) * 0.7}s`,
            }}
          />
        ))}
      </div>

      {/* Floating mechanical elements */}
      <motion.div
        className="floating-mechanical mechanical-one"
        animate={{ y: [0, -22, 0], rotate: [0, 12, 0] }}
        transition={floatingTransition}
      >
        <Settings size={65} />
      </motion.div>

      <motion.div
        className="floating-mechanical mechanical-two"
        animate={{ y: [0, 20, 0], rotate: [0, -18, 0] }}
        transition={{
          ...floatingTransition,
          duration: 6,
          delay: 0.5,
        }}
      >
        <Cog size={45} />
      </motion.div>

      <motion.div
        className="floating-mechanical mechanical-three"
        animate={{ y: [0, -15, 0], rotate: [0, 20, 0] }}
        transition={{
          ...floatingTransition,
          duration: 7,
          delay: 1,
        }}
      >
        <Wrench size={40} />
      </motion.div>

      <div className="container hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.span
            className="hero-tag"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Bike size={16} />
            TWO-WHEELER SPARE PARTS & ENGINE OILS
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
          >
            POWER YOUR
            <span>RIDE.</span>
            TRUST EVERY PART.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
          >
            Explore quality motorcycle and scooter spare parts,
            essential mechanical components, engine oils and
            accessories — everything your two-wheeler needs.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a href="#products" className="btn-primary">
              Explore Bike Parts <ArrowUpRight size={18} />
            </a>

            <a
              href="https://wa.me/919866512244"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Enquire on WhatsApp
            </a>
          </motion.div>

          <motion.div
            className="hero-location"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <MapPin size={16} />
            Amaravathi Road, Guntur
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero-side-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
      >
        BUILT FOR EVERY RIDE
      </motion.div>

      <motion.div
        className="hero-bottom"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span className="hero-bottom-line"></span>
        <span>
          <Settings size={14} />
          AVINASH AUTO ENTERPRISES
        </span>
      </motion.div>
    </section>
  );
};

export default Hero;
