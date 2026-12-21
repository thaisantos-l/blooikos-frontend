'use client';
import { useEffect, useState } from 'react';
import {
  requestServicesCta,
  type ServicesCta,
} from '../../lib/site/services-cta';
import { Header } from '../layout/Header';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { InstitutionalVisual } from '../sections/InstitutionalVisual';
import { Indicators } from '../sections/Indicators';
import { Services } from '../sections/Services';
import { Companies } from '../sections/Companies';
import { Contact } from '../sections/Contact';
import { useSiteContent } from './ContentProvider';
import { hasHeroContent } from '../../lib/site/has-hero-content';
import { useScrollReveal } from '../motion/useScrollReveal';
import styles from '../../app/page.module.scss';

export function LiveHome({
  initialServicesCta,
}: {
  initialServicesCta: ServicesCta | null;
}) {
  const mainRef = useScrollReveal();
  const { content, config, retainForm, social } = useSiteContent();
  const {
    site,
    hero,
    about,
    institutional,
    indicators,
    services,
    companies,
    contact,
  } = content;
  const [cta, setCta] = useState(initialServicesCta);
  // Atualiza na abertura, ao voltar à aba e quando a Home recebe uma nova versão.
  useEffect(() => {
    let active: AbortController | undefined;
    async function refresh() {
      if (document.visibilityState !== 'visible') return;
      active?.abort();
      const controller = new AbortController();
      active = controller;
      try {
        const next = await requestServicesCta(config, controller.signal);
        if (!controller.signal.aborted) setCta(next);
      } catch {
        // Só uma resposta válida pode remover o card já exibido.
      }
    }
    void refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('online', refresh);
    return () => {
      active?.abort();
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('online', refresh);
    };
  }, [config, services]);
  return (
    <>
      <Header site={site} variant={hasHeroContent(hero) ? 'hero' : 'solid'} />
      <main
        ref={mainRef}
        id="conteudo"
        tabIndex={-1}
        className={styles.heroMain}
      >
        <Hero hero={hero} />
        <About about={about} />
        <InstitutionalVisual institutional={institutional} />
        <Indicators indicators={indicators} />
        <Services services={services} cta={cta} />
        <Companies companies={companies} />
        <Contact
          contact={contact}
          endpoint={config.contactEndpoint}
          retainForm={retainForm}
          instagram={social.sharedInstagram}
        />
      </main>
    </>
  );
}
