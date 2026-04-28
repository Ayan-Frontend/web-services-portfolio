import styles from './SectionHeading.module.css';

const SectionHeading = ({ eyebrow, title, text, align = 'left' }) => {
  return (
    <div className={`${styles.wrapper} ${align === 'center' ? styles.center : ''}`}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
    </div>
  );
};

export default SectionHeading;
