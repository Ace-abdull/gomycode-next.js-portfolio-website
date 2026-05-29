import styles from "@/styles/Pages.module.css";

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <section className={styles.section}>
        <p className={styles.eyebrow}>Contact</p>
        <h1 className={styles.title}>
          Let us build something clear and useful.
        </h1>
        <p className={styles.lead}>
          This contact page is ready for real details when you have them. For
          now it shows a clean portfolio route with accessible links.
        </p>
        <div className={styles.contactBox}>
          <p>
            Email: <a href="mailto:hello@example.com">hello@example.com</a>
          </p>
          <p>
            GitHub: <a href="https://github.com">github.com/your-profile</a>
          </p>
          <p>
            LinkedIn:{" "}
            <a href="https://www.linkedin.com">linkedin.com/in/your-profile</a>
          </p>
        </div>
      </section>
    </main>
  );
}
