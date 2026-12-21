import type { ServicesContent } from '../../lib/site/normalize-services';
import type { ServicesCta } from '../../lib/site/services-cta';
import { ActionLink } from '../ui/ActionLink';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { ResponsiveImage } from '../ui/ResponsiveImage';
import headingStyles from '../ui/SectionHeading.module.scss';
import styles from './Services.module.scss';

export function Services({
  services,
  cta,
}: {
  services: ServicesContent;
  cta?: ServicesCta | null;
}) {
  const { eyebrow, title, description, variant, items } = services;
  const hasHeading = Boolean(eyebrow || title || description);
  if (!hasHeading && !items.length && !cta)
    return <div id="servicos" tabIndex={-1} />;
  const CardHeading = title ? 'h3' : 'h2';

  return (
    <section
      id="servicos"
      tabIndex={-1}
      aria-labelledby={title ? 'services-title' : undefined}
      className={`${styles.section} ${styles[variant]}`}
    >
      <Container>
        {hasHeading ? (
          <div className={styles.presentation} data-reveal>
            {title ? (
              <SectionHeading
                id="services-title"
                title={title}
                eyebrow={eyebrow}
                className={styles.heading}
              />
            ) : eyebrow ? (
              <p className={`${headingStyles.eyebrow} ${styles.eyebrow}`}>
                {eyebrow}
              </p>
            ) : null}
            {description ? (
              <p
                className={`${headingStyles.description} ${styles.description}`}
              >
                {description}
              </p>
            ) : null}
          </div>
        ) : null}
        {items.length || cta ? (
          <ul className={styles.cards}>
            {items.map((item, index) => (
              <li key={index} className={styles.card} data-reveal>
                {item.icon ? (
                  <ResponsiveImage
                    {...item.icon}
                    alt=""
                    fit="contain"
                    className={styles.icon}
                  />
                ) : null}
                {item.title ? (
                  <CardHeading className={styles.cardTitle}>
                    {item.title}
                  </CardHeading>
                ) : null}
                {item.description ? (
                  <p className={styles.cardDescription}>{item.description}</p>
                ) : null}
              </li>
            ))}
            {cta ? (
              <li
                className={`${styles.card} ${styles.contactCard}`}
                data-reveal
              >
                {cta.icon ? (
                  <ResponsiveImage
                    {...cta.icon}
                    alt=""
                    fit="contain"
                    className={styles.icon}
                  />
                ) : null}
                {cta.title ? (
                  <CardHeading className={styles.cardTitle}>
                    {cta.title}
                  </CardHeading>
                ) : null}
                {cta.description ? (
                  <p className={styles.cardDescription}>{cta.description}</p>
                ) : null}
                {cta.button ? (
                  <div className={styles.contactAction}>
                    <ActionLink
                      className={styles.contactButton}
                      href={cta.button.href}
                      target="_blank"
                    >
                      {cta.button.label}
                      <span aria-hidden="true"> →</span>
                    </ActionLink>
                  </div>
                ) : null}
              </li>
            ) : null}
          </ul>
        ) : null}
      </Container>
    </section>
  );
}
