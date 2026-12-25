import { profile } from '../../data/profile';
import { projects, workIntro } from '../../data/projects';
import Icon from '../icons/Icon';
import ProjectCard from './ProjectCard';
import styles from './Work.module.css';

export default function Work() {
  return (
    <section id="work" data-reveal="" className={styles.work}>
      <div className={styles.header}>
        <div>
          <div className={styles.eyebrow}>{workIntro.eyebrow}</div>
          <h2 className={styles.title}>{workIntro.title}</h2>
        </div>
        <a
          href={profile.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.githubLink}
        >
          <Icon name="github" size={16} strokeWidth={1.7} />
          {`github.com/${profile.github.handle}`}
        </a>
      </div>

      <div className={styles.list}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
