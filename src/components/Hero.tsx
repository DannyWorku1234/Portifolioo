"use client";

import { useEffect, useState } from "react";
import { Download, ChevronRight } from "lucide-react";
import styles from "./Hero.module.css";

const ROLES = [
    "Penetration Tester",
    "Cybersecurity Auditor",
    "Software Developer",
    "Ethical Hacker"
];

export default function Hero() {
    const [text, setText] = useState("");
    const [roleIndex, setRoleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [delta, setDelta] = useState(100);

    useEffect(() => {
        const ticker = setInterval(() => {
            tick();
        }, delta);

        return () => clearInterval(ticker);
    }, [text, delta]);

    const tick = () => {
        const i = roleIndex % ROLES.length;
        const fullText = ROLES[i];
        const updatedText = isDeleting
            ? fullText.substring(0, text.length - 1)
            : fullText.substring(0, text.length + 1);

        setText(updatedText);

        if (isDeleting) {
            setDelta(50);
        }

        if (!isDeleting && updatedText === fullText) {
            setIsDeleting(true);
            setDelta(2000); // Pause at full text
        } else if (isDeleting && updatedText === "") {
            setIsDeleting(false);
            setRoleIndex(roleIndex + 1);
            setDelta(100);
        }
    };

    return (
        <section className={styles.hero}>
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={styles.terminalHeader}>
                        <span className={styles.dot} style={{ background: "#ff5f56" }} />
                        <span className={styles.dot} style={{ background: "#ffbd2e" }} />
                        <span className={styles.dot} style={{ background: "#27c93f" }} />
                        <span className={styles.terminalTitle}>bash</span>
                    </div>
                    <div className={styles.terminalBody}>
                        <p className="mono">
                            <span className="text-accent">root@kali:~$</span> ./init_profile.sh
                        </p>
                        <h1 className={styles.title}>
                            Hello, I'm <span className="text-accent">Daniel Worku</span>.
                        </h1>
                        <h2 className={`mono ${styles.subtitle}`}>
                            I am&nbsp;<span className="text-secondary">{text}</span>
                            <span className={styles.cursor}>|</span>
                        </h2>
                        <p className={styles.description}>
                            Enhancing digital security through offensive testing and defensive strategies.
                            Responsible disclosure and ethical standards are at the core of my work.
                        </p>

                        <div className={styles.ctaGroup}>
                            <a href="#projects" className={styles.btnPrimary}>
                                View Portfolio <ChevronRight size={18} />
                            </a>
                            <a href="/cv.jpg" className={styles.btnSecondary} download="Daniel_Worku_CV.jpg">
                                Download CV <Download size={18} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.gridOverlay} />
        </section>
    );
}
