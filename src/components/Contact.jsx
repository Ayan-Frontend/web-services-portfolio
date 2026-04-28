import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import styles from "./Contact.module.css";

const Contact = () => {
  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.info}>
            <SectionHeading
              eyebrow="Contact Us"
              title="Let’s build a website that makes your customers say yes"
              text="Use this section to collect leads, encourage project discussions, and show that you are available for serious website work."
            />

            <div className={styles.contactList}>
              <div>
                <FiMail /> hello@yourdevstudio.com
              </div>
              <div>
                <FiPhoneCall /> +91 98765 43210
              </div>
              <div>
                <FiMapPin /> Jharkhand, India
              </div>
            </div>
          </div>

          <motion.form
            className={styles.form}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
          >
            <label>
              Full Name
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              Email Address
              <input type="email" placeholder="you@example.com" />
            </label>
            <label>
              Service Needed
              <input
                type="text"
                placeholder="Website development / SEO / Design"
              />
            </label>
            <label>
              Project Details
              <textarea
                rows="5"
                placeholder="Tell me about your project"
              ></textarea>
            </label>
            <button type="submit">Send Project Inquiry</button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
