import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Arrow } from "@/components/arrow";
import profile from "@/assets/profile.png";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getProjects, getExperiences } from "@/i18n/content";
import { Landscape } from "./landscape";
import styles from "./page.module.scss";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = getDictionary(locale);
  return { title: { absolute: dictionary.metadata.title.default }, description: dictionary.home.metadataDescription };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { home, horizon, nav } = getDictionary(locale);
  const [featured, ...projects] = getProjects(locale).slice(0, 3);
  const experiences = getExperiences(locale).slice(0, 3);

  return (
    <main>
      <section className={styles.hero}>
        <Landscape />
        <div className={styles.heading}>
          <p className="eyebrow">{home.jobTitle}</p>
          <h1>Nicolas Gomes</h1>
          <p>{horizon.intro}</p>
        </div>
        <div className={styles.bottom}>
          <div>
            <a href="https://www.linkedin.com/in/gomes-nicolas/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a href="https://github.com/GomesN95" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          </div>
          <a href="#projects">↓　{horizon.explore}</a>
          <span className="eyebrow">01 / 04</span>
        </div>
      </section>
      <section className={styles.projects} id="projects">
        <div className={styles.content}>
          <span className="eyebrow">02 / 04</span>
          <h2>{nav.projects}</h2>
          <div className={styles.selection}>
            <Link className={styles.featured} href={`/${locale}/projects#${featured.name.replaceAll(" ", "-")}`}>
              <span className="eyebrow">{featured.client}</span>
              <h3>{featured.name} <Arrow /></h3>
              <p>{featured.highlight ?? featured.summary}</p>
              <svg aria-hidden="true" viewBox="0 0 400 112" preserveAspectRatio="none">
                {Array.from({ length: 18 }, (_, i) => (
                  <path key={i} d={`M0 ${32 + i * 5} C135 ${-60 + i * 12} 215 ${170 - i * 9} 400 ${16 + i * 6}`} />
                ))}
              </svg>
            </Link>
            <div className={styles.otherProjects}>
              {projects.map(project => (
                <Link key={project.name} href={`/${locale}/projects#${project.name.replaceAll(" ", "-")}`}>
                  <h3>{project.name} <Arrow /></h3>
                  <p>{project.stack.slice(0, 3).join(" · ")}</p>
                </Link>
              ))}
              <Link className="pill" href={`/${locale}/projects`}>{horizon.all} →</Link>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.content}>
        <span className="eyebrow">03 / 04</span>
        <h2>{horizon.career}</h2>
        {experiences.map(item => (
          <Link className={styles.row} key={item.companyName} href={`/${locale}/experiences#job-${item.dates[0]}`}>
            <span>{item.dates.filter(Boolean).join(" – ")}</span>
            <h3>{item.companyName}</h3>
            <span>{item.role}</span><Arrow />
          </Link>
        ))}
        <div className={styles.links}>
          <Link className="pill" href={`/${locale}/experiences`}>{nav.experiences} →</Link>
          <Link href={`/${locale}/education`}>{nav.education} <Arrow /></Link>
        </div>
      </section>
      <section className={styles.about} id="about">
        <div className={styles.content}>
          <figure className={styles.portrait}>
            <Image src={profile} alt={home.profileAlt} sizes="(max-width: 760px) 250px, (max-width: 1060px) 34vw, 356px" />
          </figure>
          <div>
            <span className="eyebrow">04 / 04</span>
            <h2>{horizon.about}</h2>
            <p>{horizon.bio}</p>
            <div className={styles.links}>
              <Link className="pill" href={`/${locale}/contact`}>{nav.contact} <Arrow /></Link>
              <Link href={`/${locale}/skills`}>{nav.skills} →</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
