"use client";

import React from 'react';
import styles from './BackgroundVideo.module.css';

const BackgroundVideo: React.FC = () => {
    return (
        <div className={styles.videoContainer}>
            <video
                autoPlay
                loop
                muted
                playsInline
                className={styles.video}
            >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className={styles.overlay}></div>
            <div className={styles.scanlines}></div>
            <div className={styles.vignette}></div>
            <div className={styles.noise}></div>
        </div>
    );
};

export default BackgroundVideo;
