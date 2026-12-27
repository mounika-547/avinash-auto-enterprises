
import { motion } from "framer-motion";
import { Settings, Wrench, Cog } from "lucide-react";

const BikeMotion = () => {
  return (
    <section className="bike-motion-section">
      <div className="bike-motion-content">
        <motion.span
          className="bike-motion-label"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          ENGINEERED FOR THE ROAD
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Every Ride Deserves <span>Quality.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          The right parts. The right performance. Ready for every journey.
        </motion.p>
      </div>

      <div className="bike-road">
        <motion.div
          className="mechanical-parts parts-left"
          animate={{ y: [0, -18, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Settings size={48} />
        </motion.div>

        <motion.div
          className="mechanical-parts parts-right"
          animate={{ y: [0, 16, 0], rotate: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Cog size={58} />
        </motion.div>

        <motion.div
          className="mechanical-parts parts-bottom"
          animate={{ y: [0, -12, 0], rotate: [0, 25, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Wrench size={42} />
        </motion.div>

        <motion.div
          className="bike-rider"
          initial={{ x: "-65vw", opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            x: { duration: 3.2, ease: [0.2, 0.7, 0.3, 1] },
            opacity: { duration: 0.5 },
          }}
        >
          <motion.svg
            viewBox="0 0 520 240"
            className="motorcycle-svg"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Stylized motorcycle illustration"
          >
            <defs>
              <linearGradient id="bikeGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f9e29a" />
                <stop offset="55%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#9c741b" />
              </linearGradient>
            </defs>

            {/* Wheels */}
            {[125, 395].map((cx) => (
              <g key={cx}>
                <circle cx={cx} cy="174" r="54" fill="#101010" stroke="#d4af37" strokeWidth="5" />
                <circle cx={cx} cy="174" r="42" fill="none" stroke="#888" strokeWidth="2" />
                <circle cx={cx} cy="174" r="10" fill="#d4af37" />
                {[0, 45, 90, 135].map((angle) => (
                  <line
                    key={angle}
                    x1={cx}
                    y1="174"
                    x2={cx}
                    y2="132"
                    stroke="#aaa"
                    strokeWidth="2"
                    transform={`rotate(${angle} ${cx} 174)`}
                  />
                ))}
              </g>
            ))}

            {/* Motorcycle frame */}
            <path d="M125 174 L205 105 L290 174 L395 174 L330 105 L250 105 L205 105"
              fill="none" stroke="url(#bikeGold)" strokeWidth="11" strokeLinejoin="round" />

            {/* Engine */}
            <path d="M205 120 L270 120 L290 174 L220 174 Z"
              fill="#292929" stroke="#d4af37" strokeWidth="4" />
            <path d="M224 130 L263 130 M220 141 L274 141 M225 152 L279 152"
              stroke="#999" strokeWidth="4" strokeLinecap="round" />

            {/* Fuel tank */}
            <path d="M220 102 Q245 65 310 88 L335 112 L285 126 L230 119 Z"
              fill="url(#bikeGold)" stroke="#f4d77e" strokeWidth="3" />

            {/* Seat */}
            <path d="M190 94 Q225 75 260 87 L250 101 L200 105 Z"
              fill="#171717" stroke="#d4af37" strokeWidth="3" />

            {/* Front fork and handle */}
            <path d="M330 105 L395 174 M330 105 L365 78 L405 80"
              stroke="#d4af37" strokeWidth="7" strokeLinecap="round" fill="none" />

            {/* Rear suspension */}
            <path d="M180 112 L155 166" stroke="#aaa" strokeWidth="7" />
            <path d="M175 118 L160 153" stroke="#d4af37" strokeWidth="3" />

            {/* Exhaust */}
            <path d="M250 168 L325 187 L365 182"
              stroke="#999" strokeWidth="10" strokeLinecap="round" fill="none" />

            {/* Headlight */}
            <circle cx="405" cy="85" r="12" fill="#f9e29a" stroke="#d4af37" strokeWidth="4" />

            {/* Rider silhouette */}
            <circle cx="270" cy="37" r="20" fill="#222" stroke="#d4af37" strokeWidth="4" />
            <path d="M260 60 L300 91 L335 91 L350 105"
              stroke="#292929" strokeWidth="18" strokeLinecap="round" fill="none" />
            <path d="M265 64 L225 90 L205 105"
              stroke="#292929" strokeWidth="13" strokeLinecap="round" fill="none" />
            <path d="M300 91 L320 118"
              stroke="#292929" strokeWidth="13" strokeLinecap="round" fill="none" />
          </motion.svg>
        </motion.div>

        <div className="road-line" />
        <div className="road-glow" />
      </div>

      <div className="bike-motion-footer">
        <span>POWER</span>
        <span className="gold-dot">✦</span>
        <span>PERFORMANCE</span>
        <span className="gold-dot">✦</span>
        <span>RELIABILITY</span>
      </div>
    </section>
  );
};

export default BikeMotion;
