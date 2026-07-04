export const whatsappBaseUrl = "https://wa.me/5561982262335";

export const whatsappLinks = {
  general: `${whatsappBaseUrl}?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20a%20Venlare.`,
  hero: `${whatsappBaseUrl}?text=Ol%C3%A1!%20Quero%20um%20site%20para%20minha%20cl%C3%ADnica.`,
  case: `${whatsappBaseUrl}?text=Ol%C3%A1!%20Quero%20um%20resultado%20como%20o%20da%20V%C3%ADnculo%20para%20minha%20cl%C3%ADnica.`,
  start: `${whatsappBaseUrl}?text=Ol%C3%A1!%20Quero%20come%C3%A7ar%20meu%20projeto.`,
  final: `${whatsappBaseUrl}?text=Ol%C3%A1!%20Quero%20um%20or%C3%A7amento%20para%20o%20site%20da%20minha%20cl%C3%ADnica.`,
};

export const heroStats = [
  { value: "7", suffix: " dias", label: "entrega mínima" },
  { value: "+3", suffix: "x", label: "contatos via Google" },
  { value: "100", suffix: "%", label: "responsivo e rápido" },
  { value: "0", suffix: "", label: "surpresas no preço" },
];

export const specialties = [
  "Clínicas",
  "Consultórios",
  "Especialistas",
  "Médicos",
  "Laboratórios",
  "Centros de saúde",
];

export const painPoints = [
  {
    number: "01",
    title: "Invisível no Google",
    description:
      'Pacientes buscam "clínica perto de mim" e encontram o concorrente, não você. Sem site, sem presença.',
  },
  {
    number: "02",
    title: "Instagram não converte",
    description:
      "Perfil bonito gera engajamento, mas não transmite confiança suficiente para novos pacientes decidirem agendar.",
  },
  {
    number: "03",
    title: "Agendamentos manuais",
    description:
      "Sem integração digital, cada agendamento depende de você estar disponível. Hora que você dorme, você perde paciente.",
  },
  {
    number: "04",
    title: "Agência que enrola",
    description:
      "Prometem o mundo, somem por meses, mandam revisões infinitas. Você paga e espera sem previsão.",
  },
];

export const caseMetrics = [
  { value: "+3x", label: "contatos via Google" },
  { value: "60d", label: "para ver resultado" },
  { value: "100%", label: "responsivo e rápido" },
  { value: "1 clique", label: "para agendar no Wpp" },
];

export const testimonials = [
  {
    text: "Antes dependia só de indicação. Depois do site, comecei a receber mensagens de pacientes que me encontraram no Google, sem gastar nada em anúncio. Valeu cada centavo.",
    initials: "RP",
    name: "Dra. Renata P.",
    role: "Odontologista · Uberlândia, MG",
  },
  {
    text: "O que mais me surpreendeu foi a comunicação. Sabia exatamente o que estava sendo feito em cada etapa. Entregaram no prazo combinado, sem enrolação. Raridade no mercado.",
    initials: "CM",
    name: "Carlos M.",
    role: "Fisioterapeuta · Brasília, DF",
  },
  {
    text: "Tentei outras agências antes e sempre tinha algum problema: prazo, preço escondido, sumiço. Com a Venlare foi diferente do início ao fim. Recomendo sem hesitar.",
    initials: "AL",
    name: "Ana L.",
    role: "Psicóloga · Goiânia, GO",
  },
];

export const services = [
  {
    icon: "🎯",
    title: "Landing page de conversão",
    description:
      "Uma página focada em transformar visitantes em pacientes agendados. Ideal para campanhas de Google Ads ou Instagram.",
    badge: "Entrega em 7 dias",
    accentClassName: "before:from-amber-500 before:to-amber-300 hover:border-amber-400/35",
    iconClassName: "bg-amber-500/10",
  },
  {
    icon: "🖥️",
    title: "Site institucional completo",
    description:
      "Design profissional e responsivo com todas as páginas que um paciente precisa antes de agendar: serviços, equipe, localização e contato.",
    badge: "Entrega em 15 dias",
    cardClassName: "border-brand/30 bg-linear-to-br from-brand-deep/15 to-panel",
    accentClassName: "before:from-brand-deep before:to-brand",
    iconClassName: "bg-brand/15",
  },
  {
    icon: "🔍",
    title: "SEO local",
    description:
      "Fazemos sua clínica aparecer quando alguém buscar no Google por especialidade na sua cidade. Inclui Google Meu Negócio.",
    badge: "Resultado em 30 a 60 dias",
    accentClassName: "before:from-emerald-500 before:to-emerald-300 hover:border-emerald-400/35",
    iconClassName: "bg-emerald-500/10",
  },
  {
    icon: "💬",
    title: "Integração WhatsApp",
    description:
      "Botão de agendamento direto conectado ao seu WhatsApp em todo o site, para o paciente chegar até você com um clique.",
    badge: "Incluso em todos os planos",
    badgeClassName: "border-gold/25 bg-gold/10 text-gold",
    accentClassName: "before:from-[#25d366] before:to-green-400 hover:border-green-400/35",
    iconClassName: "bg-[#25d366]/10",
  },
  {
    icon: "📱",
    title: "Design responsivo",
    description:
      "Seu site perfeito em qualquer tela. Mais de 70% dos pacientes acessam pelo celular. Seu site precisa estar pronto.",
    badge: "Incluso em todos os planos",
    badgeClassName: "border-gold/25 bg-gold/10 text-gold",
    accentClassName: "before:from-blue-500 before:to-blue-300 hover:border-blue-400/35",
    iconClassName: "bg-blue-500/10",
  },
  {
    icon: "🔧",
    title: "Manutenção mensal",
    description:
      "Atualizações, ajustes e suporte técnico para seu site sempre no ar. Você cuida dos pacientes, a gente cuida do site.",
    badge: "A partir de R$ 200/mês",
    accentClassName: "before:from-gold before:to-gold-light hover:border-gold/35",
    iconClassName: "bg-gold/10",
  },
];

export const processSteps = [
  {
    step: "1",
    title: "Conversa rápida",
    description:
      "Entendemos sua clínica, seus serviços e objetivos em uma reunião objetiva. Sem formulário longo, sem burocracia.",
    time: "Dia 1",
  },
  {
    step: "2",
    title: "Proposta em 24h",
    description:
      "Você recebe um orçamento claro com prazo definido. Sem surpresa depois de assinar.",
    time: "Dia 2",
  },
  {
    step: "3",
    title: "Desenvolvemos com você",
    description:
      "Você recebe atualizações durante o processo. Acompanha tudo, sem precisar cobrar. Nada de sumir.",
    time: "Dias 3-12",
  },
  {
    step: "4",
    title: "Revisão e aprovação",
    description:
      "Ajustamos o que for necessário até ficar exatamente como você imaginou.",
    time: "Dias 13-14",
  },
  {
    step: "5",
    title: "No ar e trazendo pacientes 🚀",
    description:
      "Site publicado, domínio configurado, SEO ativado. Pronto para trazer pacientes enquanto você atende.",
    time: "Dia 15",
  },
];

export const plans = [
  {
    name: "Início",
    price: "R$ 900",
    description:
      "Ideal para consultórios que precisam começar a ter presença digital com rapidez.",
    features: [
      "Landing page (1 página)",
      "Design responsivo",
      "SEO básico",
      "Botão WhatsApp",
      "Entrega em 7 dias",
      "1 rodada de revisões",
    ],
    href: `${whatsappBaseUrl}?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20In%C3%ADcio%20da%20Venlare.`,
    buttonClassName: "outline",
  },
  {
    name: "Clínica",
    price: "R$ 2.500",
    description:
      "Site completo para clínicas que querem crescer e aparecer no Google da cidade.",
    features: [
      "Site até 5 páginas",
      "Design responsivo",
      "SEO local completo",
      "Google Meu Negócio",
      "Botão WhatsApp",
      "Entrega em 15 dias",
      "Suporte 30 dias",
      "2 rodadas de revisão",
    ],
    href: `${whatsappBaseUrl}?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20Cl%C3%ADnica%20da%20Venlare.`,
    buttonClassName: "filled",
    isFeatured: true,
  },
  {
    name: "Completo",
    price: "R$ 4.500",
    description:
      "Solução completa para clínicas que querem dominar o digital na sua região.",
    features: [
      "Site + landing page",
      "Blog integrado",
      "SEO avançado",
      "Agendamento online",
      "Setup Google Ads",
      "Entrega em 25 dias",
      "Suporte 60 dias",
      "Revisões ilimitadas",
    ],
    href: `${whatsappBaseUrl}?text=Ol%C3%A1!%20Tenho%20interesse%20no%20plano%20Completo%20da%20Venlare.`,
    buttonClassName: "outline",
  },
];

export const teamStats = [
  { value: "15", suffix: "dias", label: "entrega máxima no plano Clínica" },
  { value: "100", suffix: "%", label: "dos projetos entregues no prazo" },
  { value: "+3", suffix: "x", label: "mais contatos via Google após o site" },
  { value: "0", suffix: "", label: "clientes que pagaram mais do que o combinado" },
];

export const differentials = [
  {
    icon: "📅",
    title: "Prazo que a gente cumpre",
    description:
      'Combinamos uma data e entregamos nela. Sem "mais uma semaninha" infinita. Você tem data de entrega desde o primeiro dia.',
    className: "border-t-amber-500 text-amber-300",
  },
  {
    icon: "💬",
    title: "Comunicação real e direta",
    description:
      "Você fala diretamente com quem está fazendo seu projeto. Sem intermediário, sem aguardar dias para uma resposta.",
    className: "border-t-brand text-brand",
  },
  {
    icon: "📈",
    title: "Resultado, não só site bonito",
    description:
      "Fazemos SEO, integração e copy focados em trazer paciente. Não só em ganhar prêmio de design que não converte.",
    className: "border-t-emerald-500 text-emerald-300",
  },
  {
    icon: "💰",
    title: "Preço justo e sem surpresa",
    description:
      "Orçamento claro desde o início. O valor que combinamos no primeiro dia é o que você paga. Sem taxas escondidas.",
    className: "border-t-gold text-gold",
  },
];

export const faqs = [
  {
    question: "Preciso entender de tecnologia para ter um site?",
    answer:
      "Não. Cuidamos de tudo: hospedagem, domínio, publicação e configuração. Você só precisa nos dar as informações da sua clínica e aprovar o resultado. O resto é com a gente.",
  },
  {
    question: "Quanto tempo leva para meu site ficar pronto?",
    answer:
      "Depende do plano. Landing page em 7 dias, site institucional em 15 dias, solução completa em até 25 dias. E essas datas são compromisso real, não estimativa.",
  },
  {
    question: "E se eu não gostar do resultado?",
    answer:
      "Cada plano inclui rodadas de revisão. Ajustamos o que for necessário até você aprovar. Não entregamos nada sem a sua aprovação. Simples assim.",
  },
  {
    question: "Funciona para qualquer especialidade da saúde?",
    answer:
      "Sim. Já desenvolvemos para odontologia, psicologia, fisioterapia, nutrição, estética e outras áreas. O processo e a estratégia são adaptados para o perfil da sua clínica.",
  },
  {
    question: "O que acontece depois dos 30 dias de suporte?",
    answer:
      "Oferecemos manutenção mensal a partir de R$ 200/mês: atualizações, ajustes e suporte técnico contínuo. Mas você também pode sair sem custo adicional após o período incluso. Sem fidelidade forçada.",
  },
  {
    question: "Posso atualizar o site depois que estiver no ar?",
    answer:
      "Sim. Pequenas atualizações estão cobertas durante o suporte incluso. Para mudanças maiores ou recorrentes, a manutenção mensal cobre tudo com prioridade.",
  },
];
