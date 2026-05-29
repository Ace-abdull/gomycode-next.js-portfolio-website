import Image from "next/image";
import styles from "@/styles/Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.kicker}>Frontend developer portfolio</p>
        <h1>Building clean web experiences with Next.js.</h1>
        <p className={styles.summary}>
          I create responsive, accessible interfaces for portfolios, dashboards,
          and product pages with React, Next.js, and thoughtful CSS.
        </p>
        <div className={styles.actions}>
          <a href="/projects">View projects</a>
          <a href="/contact">Contact me</a>
        </div>
      </div>
      <Image
        className={styles.image}
        src="/portfolioimg.png"
        alt="Portfolio owner portrait"
        width={900}
        height={1125}
        priority
      />
    </section>
  );
}
