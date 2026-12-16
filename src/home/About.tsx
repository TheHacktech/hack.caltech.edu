import { AnimatedCount } from './AnimatedCount';
import { Gallery } from './Gallery';
import { eventPhotos } from './galleryPhotos';
import { Tracks } from './Tracks';
import { stats } from './content';

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-column">
          <h2 className="h2 section-title" id="about-title">
            About <span className="span">Hacktech</span>
          </h2>
          <h3 className="about-subtitle" id="stats-label">2026 Stats Recap</h3>
          <dl className="hero-stats-overlay" aria-labelledby="stats-label">
            {stats.map(({ count, suffix, label }) => (
              <div className="stat" key={label}>
                <dt className="stat-text">{label}</dt>
                <AnimatedCount count={count} suffix={suffix} />
              </div>
            ))}
          </dl>
          <div className="about-story">
            <p>
              Hacktech is Caltech’s annual student-run hackathon in Pasadena, California.{' '}
              <a href="https://jeffreyszhou.com/" target="_blank" rel="noopener">Jeffrey Zhou</a>{' '}
              is the Executive Director of Hacktech and leads the student organizing team.
            </p>
            <p>
              In 2026, more than 350 hackers joined us from over 60 universities. In 2027,
              you’ll have 36 hours to build a project on your own or in a team of up to four.
              Hacktech is free to attend and is a Major League Hacking (MLH) member event.
            </p>
            <p>
              You can come with an idea you’ve wanted to try or find one when you get here.
              If it’s your first hackathon, start with a problem you know well and see how much of
              a working prototype you can put together over a weekend. Browse past projects on our{' '}
              <a href="https://hacktech2025.devpost.com/project-gallery" target="_blank" rel="noopener">2025 Devpost</a>
              {' '}or{' '}
              <a href="https://hacktech-by-caltech-2026.devpost.com/project-gallery" target="_blank" rel="noopener">2026 Devpost</a>.
            </p>
          </div>
          <Gallery label="Hacktech event photos" photos={eventPhotos} width={1440} height={810} />
          <Tracks />
        </div>
      </div>
    </section>
  );
}
