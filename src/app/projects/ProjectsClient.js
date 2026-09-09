"use client";

import styles from "./Projects.module.css";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    number: "01",
    title: "Shopee Fraud Detector",
    desc: "An AI-powered browser extension that evaluates Shopee store reliability in real-time using XGBoost classification and SHAP explainability, integrated with a containerized Python backend",
    tags: ["Python", "XGBoost", "SHAP", 'Docker', "Chrome Extension"],
    gradient: "gradient1",
    shape: "shape1",
    link: "https://chromewebstore.google.com/detail/mjomfkbmbkfhdchhndefacelbmacdhco?utm_source=item-share-cb",
  },
  {
    number: "02",
    title: "System Recommendation Anime",
    desc: "An AI-based anime recommendation system that utilizes a combination of Content-Based Filtering (TF-IDF + Cosine Similarity) and Collaborative Filtering (LightFM) to provide personalized and relevant recommendations to users.",
    tags: ["Collaborative Filtering", "Content-Based Filtering", "LightFM", "TF-IDF", "Cosine Similarity", "Python"],
    gradient: "gradient2",
    shape: "shape2",
    link: "https://colab.research.google.com/drive/1OTYLpk0QDq0FPeX-iIgvlR6dejNlYPk_?usp=sharing",
  },
  {
    number: "03",
    title: "Creative Portofolio",
    desc: "An immersive portofolio website with 3D animations, smooth transitions, and interactive elements.",
    tags: ["Next.js", "Three.js", "GSAP", "Figma"],
    gradient: "gradient3",
    shape: "shape3",
    link: "https://www.azkafahsya.my.id/",
  },
  {
    number: "04",
    title: "Real-Time Object Detection",
    desc: "An AI-based real-time object detection system that utilizes YOLOv8 and OpenCV to identify helmets through a live webcam feed. The model is trained on a custom dataset annotated via Roboflow to provide accurate real-time inference.",
    tags: ["YOLOv8", "Object Detection", "OpenCV", "Python", "Roboflow"],
    gradient: "gradient4",
    shape: "shape4",
    link: "https://youtu.be/P6XACeqwDE8?si=eigD8hHoP1h_HNmy",
  },
  {
    number: "05",
    title: "Smart CCTV Prototype with YOLOv8",
    desc: "A real-time smart CCTV prototype using YOLOv8n and OpenCV for human detection, featuring automated alarms, pop-up notifications, screenshot captures, and comprehensive CSV logging with geolocation.",
    tags: ["YOLOv8n", "OpenCV", "Python", "Tkinter", "Geolocation API"],
    gradient: "gradient5",
    shape: "shape5",
    link: "https://youtu.be/fiZbo0Fyd8o?si=E22we_Xqs43peeYm",
  },
];

export default function ProjectsClient() {
  return (
    <div className={styles.projectsPage}>
      {/* Page title */}
      <div className={styles.pageTitle}>projects</div>

      {/* Project cards */}
      <div className={styles.cardsContainer}>
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.number}
            className={`${styles.projectCard} ${styles[project.gradient]} ${styles[project.shape]}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >

            {/* Card content */}
            <div className={styles.cardContent}>
              <div className={styles.cardNumber}>{project.number}</div>

              <div className={styles.cardDetails}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardDesc}>{project.desc}</p>
                <div className={styles.cardTags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>
                {!project.isPlaceholder ? (
                  <a href={project.link} className={styles.cardLink} target="_blank" rel="noopener noreferrer">
                    View Project
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                  </a>
                ) : (
                  <span className={styles.cardLink} style={{ opacity: 0.6, cursor: "default" }}>
                    Coming Soon
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
