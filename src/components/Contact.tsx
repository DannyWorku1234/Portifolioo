"use client";

import styles from "./Contact.module.css";

export default function Contact() {
    return (
        <section id="contact" className={styles.section}>
            <div className="container center-text">
                <p className="mono text-accent" style={{ marginBottom: '1rem' }}>05. What's Next?</p>
                <h2 className={styles.title}>Get In Touch</h2>
                <p className={styles.description}>
                    I'm currently looking for new opportunities in penetration testing and security engineering.
                    Whether you have a question or just want to say hi, my inbox is always open (and encrypted)!
                </p>

                <a href="mailto:daniworku1234@gmail.com" className={styles.btnPrimary}>
                    Initialize Communication
                </a>
            </div>
        </section>
    );
}
