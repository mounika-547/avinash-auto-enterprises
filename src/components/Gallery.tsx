
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Settings,
  Cog,
  Camera,
} from "lucide-react";

const galleryItems = [
  {
    number: "01",
    title: "Motorcycle Spare Parts",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    title: "Bike Components",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    title: "Motorcycle Engineering",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    title: "Two-Wheeler Accessories",
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=85",
  },
];

const Gallery = () => {
  return (
    <section className="gallery section-padding" id="gallery">
      <div className="container">

        {/* FLOATING DECORATIONS */}
        <div className="gallery-mechanical">
          <motion.div
            className="gallery-gear gallery-gear-one"
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Settings size={120} />
          </motion.div>

          <motion.div
            className="gallery-gear gallery-gear-two"
            animate={{ rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Cog size={75} />
          </motion.div>
        </div>

        {/* SECTION HEADING */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="gallery-camera"
            animate={{
              y: [0, -7, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Camera size={27} />
          </motion.div>

          <span className="section-label">OUR WORLD</span>

          <h2>
            Built Around
            <span> Every Ride.</span>
          </h2>

          <p>
            Explore the world of two-wheelers, spare parts
            and motorcycle engineering.
          </p>
        </motion.div>

        {/* ANIMATED GALLERY */}
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <motion.div
              className="gallery-card"
              key={item.number}
              initial={{
                opacity: 0,
                y: 55,
                scale: 0.94,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -12,
                scale: 1.015,
                transition: { duration: 0.35 },
              }}
            >
              {/* IMAGE ZOOM */}
              <motion.img
                src={item.image}
                alt={item.title}
                whileHover={{
                  scale: 1.16,
                }}
                transition={{
                  duration: 0.9,
                  ease: "easeOut",
                }}
                loading="lazy"
              />

              {/* DARK IMAGE OVERLAY */}
              <motion.div
                className="gallery-overlay"
                initial={{ opacity: 0.65 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <motion.span
                  className="gallery-number"
                  initial={{ x: -15, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3 }}
                >
                  {item.number}
                </motion.span>

                <motion.h3
                  initial={{ y: 15, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.4 }}
                >
                  {item.title}
                </motion.h3>

                <motion.a
                  href="#contact"
                  className="gallery-arrow"
                  whileHover={{
                    rotate: 45,
                    scale: 1.2,
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ArrowUpRight size={20} />
                </motion.a>
              </motion.div>

              {/* GOLDEN LIGHT SWEEP */}
              <motion.div
                className="gallery-light"
                animate={{
                  x: ["-150%", "250%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: "linear",
                  delay: index * 0.5,
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* GALLERY NOTE */}
        <motion.p
          className="gallery-note"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          
        </motion.p>

      </div>
    </section>
  );
};

export default Gallery;
