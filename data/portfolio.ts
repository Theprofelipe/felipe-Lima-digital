export type PortfolioProject = {
  slug: string;
  name: string;
  segment: string;
  url: string;
  description: string;
  features: readonly string[];
  composition: "wide" | "split" | "reverse" | "closing";
};

// Descrições conferidas nos sites públicos. Não representam resultados comerciais.
export const portfolioProjects: readonly PortfolioProject[] = [
  {
    slug: "aura-pilates",
    name: "Aura Pilates",
    segment: "Pilates e bem-estar",
    url: "https://aura-pilates-qmew.vercel.app/",
    description:
      "Uma apresentação que traduz movimento em experiência digital. A rolagem conduz a narrativa do estúdio, aproxima o visitante do espaço e abre o caminho para uma conversa pelo WhatsApp.",
    features: ["Narrativa pela rolagem", "Galeria do estúdio", "Contato pelo WhatsApp"],
    composition: "wide",
  },
  {
    slug: "estetica-nascimento",
    name: "Estética Nascimento",
    segment: "Estética e cuidados pessoais",
    url: "https://estetica-nascimento.vercel.app/",
    description:
      "Uma presença acolhedora para apresentar os cuidados faciais, corporais e com o olhar. Perfil profissional, dúvidas e localização ajudam o visitante a conhecer o espaço antes de solicitar um horário pelo WhatsApp.",
    features: ["Apresentação dos cuidados", "Perfil profissional", "Agendamento via WhatsApp"],
    composition: "split",
  },
  {
    slug: "dra-ingrid-macedo",
    name: "Dra. Ingrid Macedo",
    segment: "Odontologia estética",
    url: "https://dra-ingrid-macedo.vercel.app/",
    description:
      "Uma experiência visual para apresentar a atuação profissional em odontologia estética. A galeria permite explorar os resultados em detalhe, acompanhada de informações sobre atendimento e respostas às dúvidas iniciais.",
    features: ["Galeria com ampliação", "Apresentação profissional", "Informações de atendimento"],
    composition: "reverse",
  },
  {
    slug: "gislene-santos",
    name: "Gislene Santos",
    segment: "Advocacia criminal e execução penal",
    url: "https://gislene-santos-site.vercel.app/",
    description:
      "Uma apresentação editorial sóbria, com leitura clara das áreas de atuação e da abordagem profissional. O conteúdo organiza as dúvidas mais frequentes e oferece acesso ao perfil no Instagram.",
    features: ["Áreas de atuação", "Conteúdo informativo", "Acesso ao Instagram"],
    composition: "closing",
  },
];

export const portfolioCapabilities = [
  { title: "Desenvolvimento de sites", detail: "Presença, conteúdo e experiência construídos para o seu negócio." },
  { title: "Sistemas e aplicações web", detail: "Ferramentas sob medida para organizar informações e operações." },
  { title: "Automações digitais", detail: "Fluxos que conectam etapas e reduzem trabalho repetitivo." },
  { title: "Integrações e WhatsApp", detail: "Canais de atendimento conectados aos processos da sua empresa." },
  { title: "Presença digital", detail: "Estrutura e evolução para uma marca mais clara no ambiente digital." },
  { title: "Conteúdo para redes sociais", detail: "Materiais e estratégias alinhados à identidade e aos objetivos da marca." },
] as const;
