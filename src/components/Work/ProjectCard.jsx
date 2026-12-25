import { Fragment } from 'react';
import ProjectGallery from '../Gallery/ProjectGallery';
import styles from './ProjectCard.module.css';

/** A project: description on the left (links to the repo), gallery on the right. */
export default function ProjectCard({ project }) {
  return (
    <div className={styles.card}>
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={styles.body}>
        <div className={styles.row}>
          <div className={styles.content}>
            <div className={styles.meta}>
              <span className={styles.year}>{project.year}</span>
              <span className={styles.tag}>{project.tag}</span>
              {project.award && <span className={styles.award}>{project.award}</span>}
            </div>
            <h3 className={styles.title}>{project.title}</h3>
            <ul className={styles.bullets} style={{ color: project.bulletColor }}>
              {project.bullets.map((text, i) => (
                <li key={i} className={styles.bullet}>
                  <span className={styles.marker}>▸</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <div className={styles.stack}>
              {project.stack.map((tech, i) => (
                <Fragment key={tech}>
                  {i > 0 && <span className={styles.separator}>·</span>}
                  <span className={styles.tech}>{tech}</span>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </a>
      <ProjectGallery gallery={project.gallery} />
    </div>
  );
}
