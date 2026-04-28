import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { services } from '../data/siteData';
import styles from './Services.module.css';

const Services = () => {
  return (
    <section id="services" className={styles.services}>
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="Everything a business needs to launch, grow, and maintain a powerful website"
          text="The section layout balances visual energy with business clarity so customers instantly understand your value."
          align="center"
        />

        <div className={styles.grid}>
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div className={styles.iconWrap}><Icon /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
