/* eslint-disable @next/next/no-img-element -- Capturas locais com srcSet, dimensões reservadas e fallback nativo. */
/* eslint-disable @next/next/no-html-link-for-pages -- Mantém navegação compatível com Next e Vinext. */
import type { Metadata } from "next";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { PortfolioMotion } from "../../components/portfolio/PortfolioMotion";
import { contactLinks } from "../../data/site";
import { portfolioCapabilities, portfolioProjects, type PortfolioProject } from "../../data/portfolio";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Portfólio | Felipe Lima Digital",
  description: "Sites, experiências e sistemas desenvolvidos pela Felipe Lima Digital. Conheça os projetos e converse sobre a próxima fase do seu negócio.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Ideias que ganham vida no digital. | Felipe Lima Digital",
    description: "Uma seleção de experiências, projetos e soluções desenvolvidas pela Felipe Lima Digital.",
    url: "/portfolio",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Felipe Lima Digital — Portfólio" }],
  },
};

function ProjectChapter({ project }: { project: PortfolioProject }) {
  const image = `/images/portfolio/${project.slug}-desktop`;
  return (
    <article className={`portfolio-project portfolio-project--${project.composition} portfolio-project--${project.slug}`} id={project.slug} aria-labelledby={`title-${project.slug}`}>
      <div className="portfolio-project-inner">
        <div className="portfolio-project-copy">
          <p className="portfolio-segment">{project.segment}</p>
          <h2 id={`title-${project.slug}`}>{project.name}</h2>
          <p className="portfolio-project-description">{project.description}</p>
          <ul className="portfolio-project-features" aria-label="Destaques do projeto">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <a className="portfolio-project-link" href={project.url} target="_blank" rel="noopener noreferrer">
            Conhecer o site <span aria-hidden="true">↗</span>
            <span className="portfolio-sr-only"> de {project.name} (abre em nova aba)</span>
          </a>
        </div>
        <figure className="portfolio-project-figure">
          <a className="portfolio-shot" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Explorar o site de ${project.name} em nova aba`}>
            <img
              src={`${image}.webp`}
              srcSet={`${image}-640.webp 640w, ${image}-1080.webp 1080w, ${image}.webp 2160w`}
              sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1180px) 80vw, 1280px"
              alt={`Captura real da página inicial de ${project.name}`}
              width={2160}
              height={1500}
              loading="lazy"
              decoding="async"
            />
            <span className="portfolio-shot-open" aria-hidden="true">Explorar projeto ↗</span>
          </a>
          <figcaption>Captura do site publicado <span>{new URL(project.url).hostname}</span></figcaption>
        </figure>
      </div>
    </article>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <PortfolioMotion>
        <main>
          <section className="portfolio-intro" aria-labelledby="portfolio-title">
            <div className="portfolio-intro-heading">
              <p className="portfolio-intro-label">Portfólio Felipe Lima Digital</p>
              <h1 id="portfolio-title">Ideias que ganham <br />vida no digital.</h1>
              <div className="portfolio-intro-bottom">
                <p>Uma seleção de experiências, projetos e soluções desenvolvidas pela Felipe Lima Digital.</p>
                <a className="portfolio-intro-link" href="#projetos-selecionados">Explorar os projetos <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="portfolio-intro-gallery" aria-hidden="true">
              {portfolioProjects.slice(0, 3).map((project) => (
                <div className={`portfolio-intro-preview portfolio-intro-preview--${project.slug}`} key={project.slug}>
                  <img src={`/images/portfolio/${project.slug}-desktop-640.webp`} alt="" width={640} height={444} decoding="async" loading="eager" />
                </div>
              ))}
            </div>
          </section>

          <section className="portfolio-selection" id="projetos-selecionados" aria-label="Projetos selecionados">
            <div className="portfolio-selection-heading">
              <p>Identidades diferentes.<br />O mesmo cuidado em cada detalhe.</p>
              <div>
                <span>Sites e experiências digitais</span>
                <p>Seleção de trabalhos e projetos demonstrativos. A apresentação não implica vínculo comercial com as marcas.</p>
              </div>
            </div>
            {portfolioProjects.map((project) => <ProjectChapter key={project.slug} project={project} />)}
          </section>

          <section className="portfolio-solutions" aria-labelledby="portfolio-solutions-title">
            <div className="portfolio-solutions-intro">
              <h2 id="portfolio-solutions-title">Além da presença.<br />Dentro da operação.</h2>
              <p>O digital também pode simplificar o que acontece nos bastidores. Desenvolvemos ferramentas que conectam informação, rotina e decisão.</p>
            </div>

            <article className="portfolio-radar" aria-labelledby="portfolio-radar-title">
              <div className="portfolio-radar-copy">
                <p className="portfolio-segment">Sistema próprio</p>
                <h3 id="portfolio-radar-title">Radar de Leads</h3>
                <p>Uma ferramenta de prospecção e organização comercial para gerenciar leads, filtrar oportunidades, consultar o histórico e acompanhar as próximas ações.</p>
                <ul className="portfolio-radar-features">
                  <li>Busca e filtros por cidade, segmento e status.</li>
                  <li>Registro de atividades e mudanças de etapa.</li>
                  <li>Priorização e acompanhamento das próximas ações.</li>
                </ul>
                <p className="portfolio-radar-stack">Desenvolvido com Node.js, TypeScript e SQLite.</p>
                <a className="portfolio-project-link" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" data-budget-wizard aria-haspopup="dialog">
                  Conversar sobre um sistema <span aria-hidden="true">↗</span>
                </a>
              </div>
              <figure className="portfolio-radar-figure">
                <div className="portfolio-radar-graphic" role="img" aria-label="Diagrama conceitual: organizar leads, filtrar oportunidades e acompanhar próximas ações">
                  <div className="portfolio-radar-orbit portfolio-radar-orbit-one" />
                  <div className="portfolio-radar-orbit portfolio-radar-orbit-two" />
                  <div className="portfolio-radar-orbit portfolio-radar-orbit-three" />
                  <div className="portfolio-radar-axis" />
                  <div className="portfolio-radar-core"><span>Radar</span><strong>Próxima<br />ação.</strong></div>
                  <span className="portfolio-radar-node portfolio-radar-node-one">Organizar leads</span>
                  <span className="portfolio-radar-node portfolio-radar-node-two">Filtrar oportunidades</span>
                  <span className="portfolio-radar-node portfolio-radar-node-three">Acompanhar contatos</span>
                </div>
                <figcaption>Composição conceitual do fluxo. Não representa a interface do sistema.</figcaption>
              </figure>
            </article>

            <div className="portfolio-capabilities" aria-labelledby="portfolio-capabilities-title">
              <h3 id="portfolio-capabilities-title">O que podemos<br />construir juntos.</h3>
              <dl>
                {portfolioCapabilities.map((capability) => (
                  <div key={capability.title}>
                    <dt>{capability.title}</dt>
                    <dd>{capability.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="portfolio-contact" aria-labelledby="portfolio-contact-title">
            <p>Da primeira ideia ao próximo passo.</p>
            <h2 id="portfolio-contact-title">Seu próximo projeto <br />pode começar aqui.</h2>
            <a className="portfolio-contact-button" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" data-budget-wizard aria-haspopup="dialog">
              Vamos conversar sobre sua ideia <span aria-hidden="true">↗</span>
            </a>
            <a className="portfolio-contact-services" href="/servicos">Conhecer serviços e pacotes</a>
          </section>
        </main>
      </PortfolioMotion>
      <Footer />
    </>
  );
}
