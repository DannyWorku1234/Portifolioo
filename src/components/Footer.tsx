import { Github, Linkedin, Mail, Shield } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <Shield className="text-accent" size={32} />
                        <h3 className="mono">SecureTheSystem</h3>
                        <p>Ethical Hacking &amp; Security Audits</p>
                    </div>
                    <div className={styles.socials}>
                        <a href="#" aria-label="GitHub"><Github size={20} /></a>
                        <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        <a href="#" aria-label="Email"><Mail size={20} /></a>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p className="mono text-secondary">
                        &copy; {new Date().getFullYear()} Dani. All rights reserved.
                    </p>
                    <p className={styles.disclaimer}>
                        All testing conducted with permission.
                    </p>
                </div>
            </div>
        </footer>
    );
}
