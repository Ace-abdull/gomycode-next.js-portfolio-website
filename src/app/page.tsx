import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/components/projects";
import styles from "@/styles/Pages.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <Hero />
      <section className={styles.section}>
        <p className={styles.eyebrow}>Featured work</p>
        <h2 className={styles.title}>Recent projects with practical polish.</h2>
        <div className={styles.grid}>
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
    </main>
  );
}
