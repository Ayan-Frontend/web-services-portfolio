import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import styles from './About.module.css';

const About = () => {
  return (
    <section id="about" className={`${styles.about} reveal`}>
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="A developer-focused brand presence with design clarity and business thinking"
          text="This portfolio is designed to make customers feel they are hiring someone serious about performance, presentation, responsiveness, and long-term support."
        />

        <div className={styles.grid}>
          <motion.article
            className={styles.storyCard}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className={styles.kicker}>Why this works</span>
            <p>
              Strong spacing, layered gradients, premium cards, and crisp typography create the feeling of a capable modern developer. The goal is trust at first glance and clarity at every scroll.
            </p>
          </motion.article>

          <motion.article
            className={styles.detailCard}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div>
              <span>Design direction</span>
              <strong>Modern, energetic, premium</strong>
            </div>
            <div>
              <span>Stack preference</span>
              <strong>React.js + Tailwind + modular CSS</strong>
            </div>
            <div>
              <span>Experience goal</span>
              <strong>Make visitors want to contact you</strong>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default About;
