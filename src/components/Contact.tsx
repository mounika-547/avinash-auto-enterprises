
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Clock,
} from "lucide-react";

const contactItems = [
  {
    icon: MapPin,
    title: "Visit Our Store",
    detail: "Amaravathi Road, Arundelpet, Guntur – 522007",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+91 98665 12244",
  },
  {
    icon: Clock,
    title: "Business Enquiries",
    detail: "Contact us for product availability and assistance.",
  },
];

const Contact = () => {
  return (
    <section className="contact section-padding" id="contact">
      <div className="container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            Let's Keep Your
            <span> Ride Moving.</span>
          </h2>

          <p>
            Looking for a particular motorcycle spare part,
            engine oil or accessory? Get in touch with us.
          </p>
        </motion.div>

        <div className="contact-grid">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            {contactItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="contact-info-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  whileHover={{ x: 8 }}
                >
                  <div className="contact-icon">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            className="contact-cta"
            initial={{ opacity: 0, x: 45, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="contact-cta-icon"
              animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <MessageCircle size={42} />
            </motion.div>

            <span>HAVE A PRODUCT ENQUIRY?</span>

            <h3>
              Find the Right
              <strong> Part for Your Ride.</strong>
            </h3>

            <p>
              Message us directly on WhatsApp to enquire about
              two-wheeler spare parts, engine oils and accessories.
            </p>

            <motion.a
              href="https://wa.me/919866512244"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
              whileHover={{ y: -5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Chat on WhatsApp
              <ArrowUpRight size={18} />
            </motion.a>

            <a
              className="contact-call-link"
              href="tel:+919866512244"
            >
              <Phone size={16} />
              Call +91 98665 12244
            </a>
          </motion.div>

        </div>

        <motion.div
          className="contact-map-link"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <a
            href="https://www.google.com/maps/search/?api=1&query=Avinash+Auto+Enterprises+Amaravathi+Road+Guntur"
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={18} />
            Find us on Google Maps
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
