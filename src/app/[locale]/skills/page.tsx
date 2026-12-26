import { notFound } from "next/navigation";
import Link from "next/link";

import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

import styles from "./page.module.scss";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);

  return {
    title: dictionary.skills.metadataTitle,
    description: dictionary.skills.metadataDescription,
  };
}

export default async function SkillsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const sections = dictionary.skills.sections;

  return (
    <main className="page">
      <section className={styles.hero}>
        <p className="eyebrow">{dictionary.skills.kicker}</p>
        <h1>{dictionary.skills.title}</h1>
        <p className={styles.subtitle}>{dictionary.skills.intro}</p>
      </section>

      <section className={styles.grid}>
        <article className={styles.card}>
          <h2>{sections.hard.title}</h2>
          <ul>
            {sections.hard.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className={styles.card}>
          <h2>{sections.services.title}</h2>
          <ul>
            {sections.services.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className={styles.card}>
          <h2>{sections.soft.title}</h2>
          <ul>
            {sections.soft.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className={styles.card}>
          <h2>{sections.certifications.title}</h2>
          <ul>
            {sections.certifications.items.map((item) => (
              <li key={item.text}>
                <span>{item.text}</span>
                {item.href && item.linkLabel ? (
                  <>
                    {" "}
                    <Link href={item.href} target="_blank" rel="noreferrer" className={styles.certificationLink}>
                      {item.linkLabel}
                    </Link>
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        </article>
        <article className={styles.card}>
          <h2>{sections.languages.title}</h2>
          <p>{sections.languages.text}</p>
        </article>
      </section>
    </main>
  );
}
