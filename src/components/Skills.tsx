"use client";

import styles from "./Skills.module.css";

const skillCategories = [
    {
        title: "Cybersecurity Coverage",
        skills: ["Web App Pentesting", "Network Security", "Active Directory", "Code Review", "Vulnerability Assessment", "Threat Modeling"]
    },
    {
        title: "Tools of Trade",
        skills: ["Burp Suite", "Nmap", "Metasploit", "Wireshark", "Nessus", "FFUF", "Cobalt Strike", "Bloodhound"]
    },
    {
        title: "Development & Scripting",
        skills: ["Python", "Bash", "JavaScript/TypeScript", "Go", "Git", "Docker", "SQL", "Linux API"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className={styles.section}>
            <div className="container">
                <h2 className="section-title mono">
                    <span className="text-accent">02.</span> Skills &amp; Expertise
                </h2>

                <div className={styles.grid}>
                    {skillCategories.map((category, idx) => (
                        <div key={idx} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <span className="mono text-accent">./</span>
                                <h3 className={styles.catTitle}>{category.title}</h3>
                            </div>
                            <div className={styles.skillList}>
                                {category.skills.map(skill => (
                                    <div key={skill} className={styles.skillTag}>
                                        <span className="text-accent mono">&gt;</span> {skill}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
