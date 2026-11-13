import { contactLinks, services } from "../data/site";

const chapters = [
  { title: "Ser encontrado.", text: "Uma presença que apresenta o seu negócio e abre a conversa.", image: "presence-orbit", items: [0, 3] },
  { title: "Conectar a operação.", text: "Informações, pessoas e ferramentas no mesmo fluxo.", image: "intelligent-flow", items: [1, 4] },
  { title: "Abrir possibilidades.", text: "Menos tarefas repetitivas. Mais espaço para o próximo passo.", image: "continuity-field", items: [2, 5] },
];

export function ServicesStory() {
  return (
    <section className="solutions-story" id="servicos" aria-labelledby="solutions-title">
      <div className="container solutions-layout">
        <header className="solutions-heading">
          <span className="studio-label">O que construímos</span>
          <h2 id="solutions-title">Soluções digitais<br />sob medida.</h2>
          <p>Escolha o que o seu negócio precisa agora. O próximo passo começa com uma conversa.</p>
          <a className="studio-button" href={contactLinks.whatsapp} data-budget-wizard aria-haspopup="dialog" target="_blank" rel="noopener noreferrer">Solicitar orçamento <span aria-hidden="true">↗</span></a>
          <a className="studio-link" href="/servicos">Ver serviços e pacotes</a>
          <nav className="solutions-navigation" aria-label="Capítulos dos serviços">
            {chapters.map((chapter, index) => <a key={chapter.title} href={`#servico-${index + 1}`} aria-label={chapter.title}>{String(index + 1).padStart(2, "0")}</a>)}
          </nav>
        </header>
        <div className="solutions-track">
          {chapters.map((chapter, index) => (
            <article className="solution-chapter" id={`servico-${index + 1}`} key={chapter.title}>
              <div className="solution-art" aria-hidden="true"><img src={`/images/services/${chapter.image}-chrome-v2.webp`} width="1536" height="1024" loading="lazy" decoding="async" alt="" /></div>
              <div className="solution-content">
                <h3>{chapter.title}</h3><p>{chapter.text}</p>
                <div className="solution-offers">
                  {chapter.items.map((index) => <details key={services[index].index}><summary>{services[index].title}<span aria-hidden="true">+</span></summary><p>{services[index].description}</p><ul>{services[index].tags.map(tag => <li key={tag}>{tag}</li>)}</ul></details>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
