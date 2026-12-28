import { AnimatedCount } from "./AnimatedCount";
import { Gallery } from "./Gallery";
import { eventPhotos } from "./galleryPhotos";
import { Tracks } from "./Tracks";
import { stats } from "./content";

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-column">
          <h2 className="h2 section-title" id="about-title">
            About
          </h2>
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
              Hacktech is Caltech’s annual premier hackathon. Students come to
              our campus in Pasadena for 36 hours to design and build innovative
              tech projects to tackle today's pressing challenges. Last year,
              more than 350 hackers joined us from over 60 universities all over
              the world.
            </p>
            <p>
              You can come with an idea you’ve wanted to try or find one when
              you get here. We provide food, travel, and lodging so you can
              focus on bringing your ideas to life. We also organize networking
              events, sponsor workshops, and other activities. Browse past
              projects on our{" "}
              <a
                href="https://hacktech2025.devpost.com/project-gallery"
                target="_blank"
                rel="noopener"
              >
                2025 Devpost
              </a>{" "}
              or{" "}
              <a
                href="https://hacktech-by-caltech-2026.devpost.com/project-gallery"
                target="_blank"
                rel="noopener"
              >
                2026 Devpost
              </a>
              .
            </p>
          </div>
          <Gallery
            label="Hacktech event photos"
            photos={eventPhotos}
            width={1440}
            height={810}
          />
          <Tracks />
        </div>
      </div>
    </section>
  );
}
