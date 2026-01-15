"use client";

import Image from "next/image";
import { ShieldCheck, Lock, Terminal } from "lucide-react";
import styles from "./About.module.css";

export default function About() {
    return (
        <section id="about" className={styles.section}>
            <div className="container">
                <h2 className="section-title mono">
                    <span className="text-accent">01.</span> About Me
                </h2>

                <div className={styles.content}>
                    <div className={styles.text}>
                        <p>
                            Hello! I'm Daniel Worku, a cybersecurity enthusiast and ethical hacker with a passion for
                            breaking things to make them stronger. My journey started with a curiosity about how
                            systems work under the hood, leading me to specialize in <span className="text-accent">Penetration Testing</span> and <span className="text-accent">Offensive Security</span>.
                        </p>
                        <p>
                            I have experience auditing complex networks, web applications, and cloud infrastructure.
                        </p>

                        <div className={styles.stats}>
                            <div className={styles.statItem}>
                                <ShieldCheck className="text-accent" size={24} />
                                <span>Ethical &amp; Responsible</span>
                            </div>
                            <div className={styles.statItem}>
                                <Lock className="text-accent" size={24} />
                                <span>Security Assurance</span>
                            </div>
                            <div className={styles.statItem}>
                                <Terminal className="text-accent" size={24} />
                                <span>Continuous Learning</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.imageWrapper}>
                        <div className={styles.imageContainer}>
                            <Image
                                src="/images/me.png"
                                alt="Dani - Cybersecurity Professional"
                                width={300}
                                height={300}
                                className={styles.profileImage}
                                priority
                            />
                            <div className={styles.scanline} />
                        </div>
                        <div className={styles.frame} />
                    </div>
                </div>
            </div>
        </section>
    );
}
