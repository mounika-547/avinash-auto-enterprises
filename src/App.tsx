
import { motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Brands from "./components/Brands";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import BikeMotion from "./components/BikeMotion";
import Footer from "./components/Footer";

import {
  MapPin,
  Phone,
  MessageCircle,
  Settings,
  Navigation,
} from "lucide-react";

import "./App.css";

function ContactSection() {
  return (
    <section className="contact section-padding" id="contact">
      <div className="container contact-grid">

        {/* CONTACT INFORMATION */}
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, x: -55 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
        >
          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2>
            Your Two-Wheeler
            <span> Parts Partner.</span>
          </h2>

          <p>
            Looking for bike or scooter spare parts and engine oils?
            Contact Avinash Auto Enterprises for your requirements.
          </p>

          <div className="contact-info">

            {/* LOCATION */}
            <motion.div
              className="contact-item"
              whileHover={{
                x: 9,
                transition: { duration: 0.25 },
              }}
            >
              <motion.div
                className="contact-icon"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <MapPin size={24} />
              </motion.div>

              <div>
                <h3>Our Location</h3>
                <p>
                  Amaravathi Road, Arundelpet,
                  Guntur – 522007
                </p>
              </div>
            </motion.div>

            {/* PHONE */}
            <motion.a
              href="tel:+919866512244"
              className="contact-item"
              whileHover={{
                x: 9,
                transition: { duration: 0.25 },
              }}
            >
              <motion.div
                className="contact-icon"
                whileHover={{
                  scale: 1.2,
                  rotate: 12,
                }}
              >
                <Phone size={24} />
              </motion.div>

              <div>
                <h3>Call Us</h3>
                <p>+91 98665 12244</p>
              </div>
            </motion.a>

            {/* WHATSAPP */}
            <motion.a
              href="https://wa.me/919866512244"
              target="_blank"
              rel="noreferrer"
              className="contact-item"
              whileHover={{
                x: 9,
                transition: { duration: 0.25 },
              }}
            >
              <motion.div
                className="contact-icon whatsapp-icon"
                animate={{
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
              >
                <MessageCircle size={24} />
              </motion.div>

              <div>
                <h3>WhatsApp</h3>
                <p>
                  Enquire about spare parts and engine oils
                </p>
              </div>
            </motion.a>
          </div>
        </motion.div>

        {/* ANIMATED MAP */}
        <motion.div
          className="contact-map"
          initial={{ opacity: 0, x: 55, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="contact-map-decoration"
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Settings size={75} />
          </motion.div>

          <iframe
            title="Avinash Auto Enterprises location"
            src="https://www.google.com/maps?q=Avinash+Auto+Enterprises+Guntur&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          <motion.div
            className="map-location-badge"
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Navigation size={17} />
            Find Our Location
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

function App() {
  return (
    <div className="website">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Products />
        <Brands />
        <WhyChooseUs />
        <Gallery />
        <BikeMotion />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
