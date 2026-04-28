import { motion } from "framer-motion";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { highlights, stats } from "../data/siteData";
import styles from "./Hero.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`${styles.container} container`}>
        <motion.div
          className={`w-full ${styles.copy}`}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ staggerChildren: 0.12 }}
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className={styles.badge}
          >
            Modern websites that sell your value
          </motion.span>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className={`w-full ${styles.title}`}
          >
            I build websites that look premium, load fast, and make clients
            trust your brand instantly.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className={styles.description}
          >
            Website development, SEO, maintenance, web designing, and full
            responsive builds crafted with a bold modern UI that feels energetic
            and professional.
          </motion.p>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className={styles.buttons}
          >
            <a href="#contact" className={styles.primaryBtn}>
              Book a Project <FiArrowRight />
            </a>
            <a href="#services" className={styles.secondaryBtn}>
              Explore Services
            </a>
          </motion.div>
          <motion.ul
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className={styles.list}
          >
            {highlights.map((item) => (
              <li key={item}>
                <FiCheckCircle /> {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className={styles.codeCard}>
            <div className={styles.windowBar}>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className={styles.codeLines}>
              <p>&lt;section className="growth-ready"&gt;</p>
              <p>
                <span>const</span> brand = <span>'Your Business'</span>;
              </p>
              <p>
                <span>const</span> result = <span>'Modern + Fast + SEO'</span>;
              </p>
              <p>
                deploy(<span>premiumExperience</span>)
              </p>
            </div>
          </div>
          <div className={styles.floatingCard}>
            {stats.map((item) => (
              <div key={item.label} className={styles.statBox}>
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
