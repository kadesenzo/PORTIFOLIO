export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  activities: string[];
}

export interface EducationItem {
  course: string;
  institution: string;
  timeline: string;
}

export interface CourseItem {
  title: string;
  institution?: string;
  year: string;
}

export const PROFILE = {
  fullName: 'Kamilly Victória Ramos Kades',
  shortName: 'Kamilly Kades',
  initials: 'KV',
  photoUrl: '/assets/aistudio/WhatsApp_Image_2027-01-01_at_14.39.50_674226da.jpeg',
  subtitle: 'Profissional Administrativa | Futura estudante de Fisioterapia',
  roleShort: 'Profissional Administrativa',
  futureGoal: 'Futura estudante de Fisioterapia',
  city: 'Registro – SP',
  description:
    'Sou uma profissional proativa, organizada e comunicativa, com experiência em rotinas administrativas, controle de estoque e organização de processos. Tenho interesse em crescer profissionalmente e iniciar minha graduação em Fisioterapia.',
  aboutParagraphs: [
    'Atuo com foco em manter rotinas claras, ambientes organizados e processos que funcionem com fluidez no dia a dia. Acredito que uma boa administração nasce da atenção aos detalhes, do cumprimento de prazos e da comunicação direta com toda a equipe.',
    'Ao longo da minha trajetória, desenvolvi responsabilidade ao lidar com documentos fiscais, pagamentos, controle de estoque e apoio na administração de pessoas. Encaro cada tarefa com comprometimento e disposição para aprender continuamente.',
    'Para os próximos passos, busco oportunidades em que possa contribuir com organização e proatividade enquanto inicio minha graduação em Fisioterapia, unindo disciplina administrativa ao cuidado humano.',
  ],
  pillars: [
    {
      title: 'Organização',
      text: 'Cuidado com fluxos, documentos, estoque e prioridades do cotidiano.',
    },
    {
      title: 'Responsabilidade',
      text: 'Seriedade no acompanhamento de contas, prazos e notas fiscais.',
    },
    {
      title: 'Comunicação',
      text: 'Diálogo claro e respeitoso para facilitar a rotina da equipe.',
    },
    {
      title: 'Comprometimento',
      text: 'Presença pontual, dedicação constante e disposição para evoluir.',
    },
  ],
  experience: [
    {
      company: 'Kaen',
      role: 'Administrativa',
      period: 'Fevereiro de 2025 a março de 2026',
      activities: [
        'Controle e organização do pátio.',
        'Pagamento de contas.',
        'Controle de entrada e saída de notas fiscais.',
        'Organização e controle de estoque.',
        'Administração de funcionários.',
        'Rotinas administrativas.',
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      course: 'Fisioterapia',
      institution: 'UNISEPE',
      timeline: 'Início previsto em 2027',
    },
    {
      course: 'Ensino Médio Completo',
      institution: 'Escola Estadual Dr. Fábio Barreto',
      timeline: 'Conclusão em 2026',
    },
  ] as EducationItem[],
  courses: [
    {
      title: 'Informática Básica',
      institution: 'Fundação Bradesco',
      year: '2026',
    },
    {
      title: 'Curso de Sobrancelhas',
      year: '2026',
    },
  ] as CourseItem[],
  skills: [
    'Proatividade',
    'Organização',
    'Pontualidade',
    'Comunicação',
    'Comprometimento',
    'Controle de estoque',
    'Rotinas administrativas',
    'Informática básica',
  ],
  contact: {
    city: 'Registro – SP',
    whatsappDisplay: '(13) 99714-1524',
    whatsappHref: 'https://wa.me/5513997141524',
    email: 'kamyllyvkades@gmail.com',
    emailHref: 'mailto:kamyllyvkades@gmail.com',
  },
  navLinks: [
    {label: 'Sobre', href: '#sobre'},
    {label: 'Experiência', href: '#experiencia'},
    {label: 'Formação', href: '#formacao'},
    {label: 'Cursos', href: '#cursos'},
    {label: 'Habilidades', href: '#habilidades'},
  ],
};
