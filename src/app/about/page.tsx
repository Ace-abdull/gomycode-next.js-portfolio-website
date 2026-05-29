import Image from "next/image";
import styles from "@/styles/Pages.module.css";

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={`${styles.section} ${styles.split}`}>
        <Image
          className={styles.portrait}
          src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
          alt="Portrait of a smiling professional"
          width={900}
          height={900}
        />
        <div>
          <p className={styles.eyebrow}>About</p>
          <h1 className={styles.title}>
            A developer focused on useful details.
          </h1>
          <p className={styles.lead}>
            I enjoy turning ideas into structured pages, reusable components,
            and interfaces that feel easy to scan. This portfolio demonstrates
            file-based routing, shared components, CSS Modules, and image
            display in a simple Next.js app.
          </p>
          <ul className={styles.list}>
            <li>Builds responsive layouts with React and Next.js.</li>
            <li>Uses scoped CSS to keep components organized.</li>
            <li>Creates accessible pages with clear navigation.</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
