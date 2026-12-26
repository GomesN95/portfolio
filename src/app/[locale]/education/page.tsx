import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";
import { getEducations } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";

import styles from "./page.module.scss";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);

  return {
    title: dictionary.education.metadataTitle,
    description: dictionary.education.metadataDescription,
  };
}

export default async function EducationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const educations = getEducations(locale);

  return (
    <main className="page">
      <h1>{dictionary.education.title}</h1>
      {educations.map(item => (
        <article className={styles.entry} key={item.yearEnd}>
          <span>{item.yearEnd}</span>
          <div>
            <h2>{item.diploma}</h2>
            <p>{item.field}</p>
            <p>{item.school} · {item.city}</p>
          </div>
        </article>
      ))}
    </main>
  );
}
