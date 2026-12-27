
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  MessageCircle,
  Settings,
  Cog,
  Wrench,
} from "lucide-react";

const Footer = () => {
  const footerLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Brands", href: "#brands" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9 }}
    >

      {/* FLOATING MECHANICAL DECORATIONS */}
      <div className="footer-mechanical">
        <motion.div
          className="footer-gear footer-gear-one"
          animate={{ rotate: 360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Settings size={145} />
        </motion.div>

        <motion.div
          className="footer-gear footer-gear-two"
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
          className="footer-wrench"
          animate={{
            y: [0, -12, 0],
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

      <div className="container footer-main">

        {/* BRAND COLUMN */}
        <motion.div
          className="footer-brand"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <a href="#home" className="brand-logo">
            <motion.span
              className="logo-icon"
              whileHover={{
                rotate: 360,
                scale: 1.12,
              }}
              transition={{ duration: 0.7 }}
            >
              A
            </motion.span>

            <span className="logo-text">
              AVINASH
              <small>AUTO ENTERPRISES</small>
            </span>
          </a>

          <p>
            Your destination for two-wheeler spare parts,
            mechanical components, engine oils and accessories
            in Guntur.
          </p>

          <motion.a
            href="https://wa.me/919866512244"
            target="_blank"
            rel="noreferrer"
            className="footer-whatsapp"
            whileHover={{
              y: -6,
              scale: 1.04,
            }}
            whileTap={{ scale: 0.97 }}
          >
            <MessageCircle size={17} />
            Chat on WhatsApp
            <ArrowUpRight size={15} />
          </motion.a>
        </motion.div>

        {/* QUICK LINKS */}
        <motion.div
          className="footer-column"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <h3>Quick Links</h3>

          {footerLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: 0.2 + index * 0.08,
              }}
              whileHover={{
                x: 8,
                color: "#d4af37",
              }}
            >
              {link.name}
              <ArrowUpRight size={13} />
            </motion.a>
          ))}
        </motion.div>

        {/* PRODUCT LINKS */}
        <motion.div
          className="footer-column"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h3>Our Products</h3>

          {[
            "Two-Wheeler Parts",
            "Engine Components",
            "Engine Oils",
            "Bike Accessories",
          ].map((product, index) => (
            <motion.a
              key={product}
              href="#products"
              whileHover={{
                x: 8,
                color: "#d4af37",
              }}
              transition={{ duration: 0.25 }}
            >
              {product}
            </motion.a>
          ))}
        </motion.div>

        {/* CONTACT COLUMN */}
        <motion.div
          className="footer-column footer-contact"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          <h3>Contact Us</h3>

          <motion.p whileHover={{ x: 5 }}>
            <MapPin size={17} />
            Amaravathi Road, Arundelpet, Guntur – 522007
          </motion.p>

          <motion.a
            href="tel:+919866512244"
            whileHover={{ x: 5 }}
          >
            <Phone size={17} />
            +91 98665 12244
          </motion.a>

          <motion.a
            href="https://wa.me/919866512244"
            target="_blank"
            rel="noreferrer"
            whileHover={{ x: 5 }}
          >
            <MessageCircle size={17} />
            WhatsApp Enquiry
          </motion.a>
        </motion.div>

      </div>

      {/* FOOTER BOTTOM */}
      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="container footer-bottom-content">
          <p>
            © {new Date().getFullYear()} Avinash Auto Enterprises.
            All rights reserved.
          </p>

          <motion.a
            href="#home"
            whileHover={{
              y: -5,
              color: "#d4af37",
            }}
          >
            Back to top ↑
          </motion.a>
        </div>
      </motion.div>

    </motion.footer>
  );
};

export default Footer;
