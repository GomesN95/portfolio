import { IProject } from "@/interfaces/project.interface";
import { Tag } from "../tag/tag";

import styles from "./project-card.module.scss";

export function ProjectCard(props: {
  project: IProject;
  viewProjectLabel: string;
  statusLabels: Record<"live" | "case-study" | "private", string>;
}) {
  const statusLabel = props.statusLabels[props.project.status];

  return (
    <article id={props.project.name.replaceAll(" ", "-")} className={styles.projectCard}>
      <div>
        <div className={styles.topline}>
          <p className={styles.client}>{props.project.client}{props.project.period && ` · ${props.project.period}`}</p>
          <p className={styles.status}>{statusLabel}</p>
        </div>
        <h2>{props.project.name}</h2>
        <p className={styles.summary}>{props.project.summary}</p>
        <div className={styles.tags}>
          {props.project.stack.map((skill) => (
            <Tag key={skill} value={skill} />
          ))}
        </div>
        {props.project.href ? (
          <a href={props.project.href} target="_blank" rel="noreferrer" className={styles.link}>
            {props.viewProjectLabel}
          </a>
        ) : null}
      </div>
    </article>
  );
}
