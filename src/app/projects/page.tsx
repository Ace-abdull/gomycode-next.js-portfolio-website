import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/components/projects";
import styles from "@/styles/Pages.module.css";

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <section className={styles.section}>
        <p className={styles.eyebrow}>Projects</p>
        <h1 className={styles.title}>Selected work and portfolio samples.</h1>
        <p className={styles.lead}>
          These sample projects use free Unsplash images and reusable data to
          show how portfolio work can be presented across multiple pages.
        </p>
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>
    </main>
  );
}
