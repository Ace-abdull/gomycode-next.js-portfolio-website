import Image from "next/image";
import styles from "@/styles/ProjectCard.module.css";

type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
  tags: string[];
};

export function ProjectCard({
  title,
  description,
  image,
  tags,
}: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <Image
        className={styles.image}
        src={image}
        alt={`${title} preview`}
        width={900}
        height={563}
      />
      <div className={styles.content}>
        <h2>{title}</h2>
        <p>{description}</p>
        <ul className={styles.tags}>
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
