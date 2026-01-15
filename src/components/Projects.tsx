"use client";

import { Github, ExternalLink, Lock, AlertTriangle } from "lucide-react";
import styles from "./Projects.module.css";

const projects = [
    {
        title: "Vulnerable Shop App",
        description: "A deliberately vulnerable e-commerce application built to demonstrate OWASP Top 10 security flaws like SQLi, XSS, and IDOR.",
        tech: ["Node.js", "Express", "MongoDB", "Docker"],
        links: { github: "#", live: "#" },
        type: "Lab"
    },
    {
        title: "Pentest Report Generator",
        description: "Automated tool to generate standardized penetration testing reports from raw vulnerability scan data.",
        tech: ["Python", "LaTeX", "Jinja2"],
        links: { github: "#" },
        type: "Tool"
    },
    {
        title: "Network Scanner",
        description: "A multi-threaded network scanner with service detection and banner grabbing capabilities.",
        tech: ["Go", "Raw Sockets"],
        links: { github: "#" },
        type: "Tool"
    },
    {
        title: "CTF Writeups Collection",
        description: "Comprehensive repository of writeups for HackTheBox and TryHackMe machines, focusing on privilege escalation techniques.",
        tech: ["Markdown", "Analysis"],
        links: { github: "#" },
        type: "Research"
    }
];

export default function Projects() {
    return (
        <section id="projects" className={styles.section}>
            <div className="container">
                <h2 className="section-title mono">
                    <span className="text-accent">03.</span> Projects &amp; Labs
                </h2>

                <div className={styles.grid}>
                    {projects.map((project, idx) => (
                        <div key={idx} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <div className={styles.folderIcons}>
                                    {project.type === "Lab" ? <AlertTriangle size={32} className="text-danger" /> : <Lock size={32} className="text-accent" />}
                                </div>
                                <div className={styles.links}>
                                    {project.links.github && <a href={project.links.github} aria-label="GitHub"><Github size={20} /></a>}
                                    {project.links.live && <a href={project.links.live} aria-label="Live Demo"><ExternalLink size={20} /></a>}
                                </div>
                            </div>

                            <h3 className={styles.projectTitle}>{project.title}</h3>

                            <p className={styles.description}>
                                {project.description}
                            </p>

                            <ul className={styles.techList}>
                                {project.tech.map(t => (
                                    <li key={t} className="mono">{t}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
