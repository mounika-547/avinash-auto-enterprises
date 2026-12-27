
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bike,
  Settings,
  Droplets,
  Wrench,
} from "lucide-react";

const products = [
  {
    number: "01",
    title: "Bike Spare Parts",
    description:
      "Essential spare parts for motorcycles and scooters to support everyday maintenance and repairs.",
    icon: Bike,
    category: "TWO-WHEELER PARTS",
  },
  {
    number: "02",
    title: "Engine Components",
    description:
      "Mechanical components and essential parts for maintaining two-wheeler performance.",
    icon: Settings,
    category: "MECHANICAL PARTS",
  },
  {
    number: "03",
    title: "Engine Oils",
    description:
      "Engine oils for motorcycles and scooters to support smooth engine operation.",
    icon: Droplets,
    category: "LUBRICANTS",
  },
  {
    number: "04",
    title: "Bike Accessories",
    description:
      "Useful accessories and additional products for your two-wheeler.",
    icon: Wrench,
    category: "ACCESSORIES",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 55 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

const Products = () => {
  return (
    <section className="products section-padding" id="products">
      <div className="container">

        {/* ANIMATED BACKGROUND GEARS */}
        <div className="products-decoration">
          <motion.div
            className="products-gear gear-one"
            animate={{ rotate: 360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Settings size={110} />
          </motion.div>

          <motion.div
            className="products-gear gear-two"
            animate={{ rotate: -360 }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Settings size={65} />
          </motion.div>
        </div>

        {/* SECTION HEADING */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">WHAT WE OFFER</span>

          <h2>
            Everything Your
            <span> Bike Needs.</span>
          </h2>

          <p>
            Explore our range of two-wheeler spare parts,
            mechanical components, engine oils and accessories.
          </p>
        </motion.div>

        {/* PRODUCT CARDS */}
        <motion.div
          className="product-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {products.map((product) => {
            const Icon = product.icon;

            return (
              <motion.div
                className="product-card"
                key={product.number}
                variants={cardVariants}
                whileHover={{
                  y: -12,
                  scale: 1.025,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="product-top">
                  <span className="product-category">
                    {product.category}
                  </span>
                  <span>{product.number}</span>
                </div>

                {/* ANIMATED PRODUCT ICON */}
                <motion.div
                  className="product-icon"
                  whileHover={{
                    rotate: 15,
                    scale: 1.2,
                  }}
                  animate={
                    product.number === "02"
                      ? { rotate: [0, 90, 180, 270, 360] }
                      : product.number === "03"
                      ? { y: [0, -6, 0] }
                      : product.number === "04"
                      ? { rotate: [0, -12, 12, 0] }
                      : { y: [0, -5, 0] }
                  }
                  transition={{
                    duration: product.number === "02" ? 12 : 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Icon size={34} />
                </motion.div>

                <h3>{product.title}</h3>

                <p>{product.description}</p>

                <a href="#contact" className="product-link">
                  Enquire Now <ArrowUpRight size={18} />
                </a>

                {/* GOLD HOVER GLOW */}
                <motion.div
                  className="product-card-glow"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* FLOATING MECHANICAL SPARKS */}
        <div className="products-sparks">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
            <motion.span
              key={item}
              animate={{
                y: [0, -35, 0],
                opacity: [0.1, 0.8, 0.1],
                scale: [0.5, 1.3, 0.5],
              }}
              transition={{
                duration: 3 + item * 0.4,
                repeat: Infinity,
                delay: item * 0.3,
              }}
            />
          ))}
        </div>

        {/* BOTTOM NOTE */}
        <motion.p
          className="catalogue-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Looking for a specific bike part? Contact us to enquire about
          availability.
        </motion.p>

      </div>
    </section>
  );
};

export default Products;
