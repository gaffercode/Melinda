import { ArchiveCabinet } from "./ArchiveCabinet";
import styles from "./ArchiveTimeline.module.css";

export type ArchiveEntry = {
  period: string;
  title: string;
  items: readonly string[];
  source?: { href: string; label: string };
};

export function ArchiveTimeline({
  id,
  title,
  entries,
}: {
  id: string;
  title: string;
  entries: readonly ArchiveEntry[];
}) {
  return (
    <figure className={styles.archive} aria-labelledby={`${id}-caption`}>
      <figcaption className={styles.caption}>
        <h3 id={`${id}-caption`} className="melinda-h3">{title}</h3>
        <p className="melinda-caption">Pilih periode untuk membuka laci arsipnya.</p>
      </figcaption>
      <div className={styles.layout}>
        <div className={styles.exhibit}>
          <p className={styles.exhibitTitle}>Kabinet arsip</p>
          <ArchiveCabinet title={title} count={entries.length} />
          <p className={styles.readout}>
            {entries.map(({ period }, index) => (
              <span key={period} data-archive-period={index}>{period}</span>
            ))}
          </p>
        </div>
        <fieldset className={styles.stations}>
          <legend className="sr-only">Pilih periode {title.toLowerCase()}</legend>
          {entries.map(({ period, title: entryTitle, items, source }, index) => (
            <article key={period} className={styles.station}>
              <input
                type="radio"
                className="sr-only"
                id={`${id}-${index}`}
                name={id}
                data-archive-choice={index}
                defaultChecked={index === 0}
                aria-describedby={`${id}-milestone-${index}`}
              />
              <label htmlFor={`${id}-${index}`} className={styles.period}>{period}</label>
              <h4 id={`${id}-milestone-${index}`} className="melinda-h3 mt-2.5">{entryTitle}</h4>
              <ul className="melinda-caption mt-2 list-outside list-disc space-y-1.5 pl-4 sm:mt-3">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              {source ? <a className="patient-inline-action melinda-caption mt-3 inline-block" href={source.href}>{source.label}</a> : null}
            </article>
          ))}
        </fieldset>
      </div>
    </figure>
  );
}
