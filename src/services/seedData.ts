export interface PracticeArea {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  whenToSeek: string[];
  faq: { question: string; answer: string }[];
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  image: string;
  author: string;
  category: string;
  readTime: string;
  status: 'draft' | 'published';
  createdAt: string;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
}

export interface GeneralSettings {
  name: string;
  oab: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  instagram: string;
  linkedin: string;
  seoTitle: string;
  seoDescription: string;
  logoSvg: string;
  bannerTitle: string;
  bannerSubtitle: string;
}

export const seedPracticeAreas: PracticeArea[] = [
  {
    id: "direito-imobiliario",
    title: "Direito Imobiliário e Transações de Alto Padrão",
    shortDescription: "Segurança jurídica em aquisições, estruturação de incorporações e regularização de patrimônio imobiliário de alto valor.",
    fullDescription: "O mercado imobiliário premium exige assessoria jurídica minuciosa. Nossa atuação é focada na blindagem jurídica de transações imobiliárias complexas, elaboração e análise de contratos de compra e venda de imóveis de luxo, assessoria a investidores, constituição de incorporações imobiliárias e condomínios, bem como na regularização de propriedades urbanas e rurais.",
    whenToSeek: [
      "Aquisição ou venda de imóveis residenciais ou comerciais de alto padrão.",
      "Necessidade de auditoria jurídica (due diligence) imobiliária preventiva.",
      "Estruturação de incorporações imobiliárias e loteamentos.",
      "Regularização de matrícula de imóveis e disputas de posse ou propriedade.",
      "Elaboração de contratos de locação comercial estruturados (built-to-suit)."
    ],
    faq: [
      {
        question: "O que é a due diligence imobiliária e qual sua importância?",
        answer: "É uma investigação aprofundada sobre a situação jurídica do imóvel e dos vendedores antes do fechamento do negócio. Ela identifica potenciais riscos, como dívidas ocultas, penhoras, litígios judiciais em andamento ou problemas na matrícula do imóvel, prevenindo a perda do bem ou prejuízos financeiros severos."
      },
      {
        question: "Como o direito preventivo protege um investidor imobiliário?",
        answer: "Através da estruturação adequada dos contratos e da análise prévia de riscos tributários e de passivos. O direito preventivo desenha garantias contratuais sólidas que limitam a responsabilidade e preveem penalidades claras em caso de inadimplemento da outra parte."
      }
    ],
    ctaText: "Agende um atendimento informativo sobre Direito Imobiliário"
  },
  {
    id: "planejamento-sucessorio",
    title: "Planejamento Sucessório e Gestão Patrimonial",
    shortDescription: "Preservação e transmissão estruturada do patrimônio familiar, com foco na eficiência tributária e na redução de conflitos.",
    fullDescription: "A estruturação da sucessão patrimonial é fundamental para a perpetuidade dos bens e a harmonia familiar. Desenvolvemos estratégias sob medida que compreendem a constituição de holdings patrimoniais e familiares, elaboração de testamentos, doações com reserva de usufruto, acordos de sócios em empresas familiares e governança corporativa, sempre buscando a minimização de custos tributários de forma legal (elisão fiscal).",
    whenToSeek: [
      "Desejo de planejar a partilha de bens em vida, evitando o processo tradicional de inventário judicial.",
      "Organização de patrimônio familiar distribuído em diferentes classes de ativos ou empresas.",
      "Necessidade de mitigar o impacto do imposto sobre herança (ITCMD).",
      "Definição de regras de transição e governança em empresas familiares.",
      "Proteção de patrimônio contra riscos operacionais e de terceiros."
    ],
    faq: [
      {
        question: "O que é uma Holding Familiar e quais suas vantagens?",
        answer: "A Holding Familiar é uma empresa criada para centralizar a propriedade dos bens de uma família. Suas principais vantagens incluem a simplificação da administração dos bens, facilitação da partilha de cotas sociais em vida (reduzindo a necessidade de inventário) e a possibilidade de otimização fiscal nos rendimentos imobiliários e na tributação da herança."
      },
      {
        question: "Um planejamento sucessório elimina totalmente a necessidade de inventário?",
        answer: "Quando estruturado de forma completa (doação de cotas com cláusulas de usufruto e reversão, previdência privada estruturada, etc.), ele pode eliminar a necessidade de inventário judicial ou extrajudicial para os ativos que foram planejados, permitindo uma transferência imediata do controle patrimonial aos herdeiros."
      }
    ],
    ctaText: "Saiba mais sobre estratégias de Planejamento Sucessório"
  },
  {
    id: "direito-corporativo",
    title: "Direito Corporativo e Societário Preventivo",
    shortDescription: "Consultoria estratégica para empresas, com foco em governança corporativa, contratos comerciais e blindagem operacional.",
    fullDescription: "Uma estrutura corporativa sólida é o alicerce para o crescimento sustentável de qualquer negócio. Prestamos assessoria a sociedades limitadas, anônimas e startups na elaboração de atos societários, contratos complexos nacionais e internacionais, acordos de acionistas e sócios, estruturação de planos de stock options, assessoria em operações de fusões e aquisições (M&A) e conformidade jurídica preventiva.",
    whenToSeek: [
      "Entrada de novos sócios ou investidores e redação de Acordo de Sócios.",
      "Negociação e fechamento de contratos comerciais de alta relevância ou risco.",
      "Necessidade de reestruturação societária para otimização operacional ou sucessória.",
      "Prevenção e resolução interna de conflitos entre sócios ou acionistas.",
      "Implementação de boas práticas de Governança Corporativa."
    ],
    faq: [
      {
        question: "Qual a importância do Acordo de Sócios para uma empresa?",
        answer: "O Acordo de Sócios (ou acionistas) é um instrumento privado que disciplina temas críticos que não constam no Contrato Social, como o direito de preferência na compra de cotas, regras de saída (tag along e drag along), critérios de distribuição de lucros adicionais, quóruns qualificados para decisões e métodos de resolução de impasses societários, evitando a paralisação das atividades da empresa em caso de desavença."
      },
      {
        question: "Como a advocacia corporativa preventiva reduz custos?",
        answer: "Mapeando passivos latentes em contratos operacionais, trabalhistas e tributários. Ao sanar fragilidades antes que gerem litígios judiciais, a empresa economiza em custas processuais, depósitos recursais e condenações financeiras significativas."
      }
    ],
    ctaText: "Solicite uma consulta institucional para sua empresa"
  }
];

export const seedFAQ: FAQItem[] = [
  {
    id: "faq-1",
    question: "Como funciona a consulta inicial com o escritório?",
    answer: "A consulta inicial é agendada previamente e visa o entendimento preliminar dos fatos trazidos pelo cliente. Nesse encontro de caráter informativo, analisamos a documentação básica e traçamos as linhas gerais das possibilidades de atuação, seja de forma preventiva ou contenciosa. Em respeito às diretrizes da OAB, não emitimos pareceres definitivos sobre casos concretos sem a devida formalização da contratação.",
    category: "Geral"
  },
  {
    id: "faq-2",
    question: "Quais são as modalidades de contratação de honorários advocatícios?",
    answer: "Trabalhamos com honorários advocatícios estruturados de acordo com a complexidade de cada demanda, respeitando a tabela de honorários da OAB/RS. Os honorários podem ser fixados de forma global (pro labore), mediante valor mensal em contratos de assessoria contínua (partido), ou atrelados ao êxito da demanda em casos específicos permitidos pela ética profissional. Todos os custos e formas de pagamento constam detalhadamente em contrato escrito de prestação de serviços jurídicos.",
    category: "Geral"
  },
  {
    id: "faq-3",
    question: "Como o escritório garante a confidencialidade e segurança das informações?",
    answer: "Adotamos uma política rigorosa de segurança da informação e sigilo profissional, conforme exigido pelo Estatuto da Advocacia da OAB e pela Lei Geral de Proteção de Dados (LGPD). Todos os documentos fornecidos pelos clientes são armazenados em servidores seguros com controle de acesso criptografado e termo de sigilo mantido por todos os colaboradores envolvidos.",
    category: "LGPD & Segurança"
  },
  {
    id: "faq-4",
    question: "O escritório atua fora do estado do Rio Grande do Sul?",
    answer: "Sim. Embora nossa sede física seja em Porto Alegre/RS, a digitalização dos processos judiciais e a implantação de audiências virtuais nos tribunais de todo o país permitem a nossa atuação e representação jurídica em qualquer estado da federação, operando com total eficiência por meio de reuniões online e peticionamento eletrônico centralizado.",
    category: "Geral"
  }
];

export const seedCategories = [
  { id: "planejamento", name: "Planejamento Patrimonial" },
  { id: "imobiliario", name: "Direito Imobiliário" },
  { id: "societario", name: "Direito Societário" },
  { id: "preventivo", name: "Advocacia Preventiva" }
];

export const seedPosts: BlogPost[] = [
  {
    id: "post-holding-familiar",
    title: "Holding Familiar como Instrumento de Perpetuidade Patrimonial",
    slug: "holding-familiar-como-instrumento-de-perpetuidade-patrimonial",
    summary: "Uma análise informativa sobre como a constituição de holdings pode organizar a sucessão familiar, mitigar tributos legítimos e blindar ativos contra instabilidades externas.",
    content: `## A Importância do Planejamento no Contexto Familiar

A sucessão de bens é um dos momentos mais delicados para a estrutura de uma família e a saúde financeira de seus negócios. Sem um planejamento prévio, a abertura de um inventário judicial costuma ser marcada por altos custos tributários (ITCMD), custas judiciais e, não raro, desgastes emocionais e conflitos que resultam na fragmentação ou desvalorização do patrimônio acumulado.

A **Holding Familiar** desponta como uma das alternativas mais eficientes para organizar e pacificar a transmissão patrimonial em vida.

### O que é uma Holding Familiar?

Trata-se de uma sociedade empresária ou patrimonial (geralmente sob a forma de sociedade limitada) cujos sócios são membros da própria família e cujo objeto social é a administração dos bens do grupo familiar (imóveis, cotas sociais de outras empresas, investimentos, marcas, etc.).

Ao invés de os bens estarem registrados nas pessoas físicas dos patriarcas, eles são integralizados ao capital social da holding familiar.

### Principais Benefícios da Estruturação

1. **Evita o Inventário Tradicional:** Através da doação das cotas da holding para os herdeiros com cláusula de usufruto vitalício em favor dos patriarcas, a partilha já fica definida. Em caso de falecimento, os herdeiros passam à administração direta das cotas de forma imediata, sem necessidade de inventário judicial.
2. **Eficiência Fiscal (Elisão Fiscal):** Os rendimentos provenientes de aluguéis de imóveis administrados por uma holding patrimonial de lucros presumidos possuem, na maioria dos casos, uma carga tributária significativamente inferior à tabela progressiva de Imposto de Renda da Pessoa Física (que chega a 27,5%).
3. **Cláusulas de Proteção Patrimonial:** Na doação das cotas aos herdeiros, podem ser gravadas cláusulas restritivas de **inalienabilidade** (as cotas não podem ser vendidas), **incomunicabilidade** (não se comunicam ao cônjuge do herdeiro, protegendo o patrimônio em caso de divórcio) e **impenhorabilidade** (as cotas não respondem por dívidas particulares dos herdeiros).

### Quando Considerar a Constituição de uma Holding?

Diferente do que se pensa, a constituição de uma holding familiar não se restringe a grandes fortunas. Famílias com patrimônio constituído por dois ou mais imóveis sob aluguel ou participações em empresas operacionais já encontram nítidos benefícios organizacionais, fiscais e sucessórios ao adotar essa estrutura jurídica.

---
*Este artigo tem caráter puramente informativo e educacional, não constituindo parecer legal ou consultoria jurídica personalizada.*`,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80",
    author: "Maurício Cavalheiro Braga",
    category: "Planejamento Patrimonial",
    readTime: "5 min de leitura",
    status: "published",
    createdAt: "2026-07-15T10:00:00Z",
    seoTitle: "Holding Familiar e Perpetuidade Patrimonial | Dr. Maurício Braga",
    seoDescription: "Saiba como a Holding Familiar ajuda na sucessão patrimonial, eficiência tributária legal e proteção de ativos. Guia informativo.",
    tags: ["Holding", "Sucessão", "Tributário", "Patrimônio"]
  },
  {
    id: "post-compra-imoveis-seguranca",
    title: "Auditoria Jurídica na Compra de Imóveis: Reduzindo Riscos Financeiros",
    slug: "auditoria-juridica-na-compra-de-imoveis-reduzindo-riscos-financeiros",
    summary: "Entenda a relevância da due diligence imobiliária na aquisição de propriedades e como a avaliação documental prévia protege investidores de fraudes e penhoras.",
    content: `## A Ilusão da Compra Sem Riscos

Adquirir um imóvel é, para a maioria das pessoas e investidores, uma decisão financeira de alta magnitude. No entanto, muitos compradores limitam sua análise à estética do imóvel, à localização e ao preço, confiando que a certidão de ônus reais atualizada seja suficiente para garantir a segurança da operação.

A verdade é que a mera certidão do registro de imóveis não revela todo o histórico jurídico que pode comprometer a transação. A realização de uma **Due Diligence Imobiliária** (auditoria documental) é o único mecanismo capaz de blindar o adquirente de forma robusta.

### O que é a Due Diligence Imobiliária?

Trata-se de um procedimento de auditoria preventiva, realizado antes da assinatura de qualquer compromisso de compra e venda, no qual são solicitadas e detalhadamente analisadas dezenas de certidões e documentos tanto do imóvel quanto de todos os proprietários atuais e anteriores do bem.

### Quais riscos são mitigados pela Auditoria Documental?

* **Fraude à Execução:** Se o vendedor responde a processos judiciais que podem levá-lo à insolvência, a venda do imóvel pode ser declarada ineficaz pelo juiz, fazendo com que o comprador perca o bem para quitar a dívida do vendedor, mesmo que a transação tenha sido realizada de boa-fé.
* **Passivos Condominiais e Tributários:** Dívidas de IPTU e condomínio acompanham o imóvel (são obrigações *propter rem*). O comprador assume a responsabilidade pelo pagamento dessas dívidas pendentes de períodos anteriores.
* **Problemas na Matrícula e Gravames:** Alienações fiduciárias, penhoras judiciais, hipotecas e gravames de usufruto que não foram baixados devidamente ou cuja documentação de origem apresente vícios.
* **Restrições Ambientais e Urbanísticas:** No caso de terrenos ou glebas, a análise jurídica identifica restrições de construção em áreas de preservação ou pendências com órgãos de zoneamento urbano.

### O Papel do Advogado Especialista

O profissional especializado em Direito Imobiliário atua como um auditor neutro e técnico, emitindo um **Relatório de Risco (Legal Opinion)**. Esse documento detalha se a compra é recomendável, quais são os riscos identificados e quais cláusulas de garantia devem ser inseridas no contrato de compra e venda para proteger o sinal pago e resguardar o adquirente de futuras perdas.

---
*Este artigo tem caráter puramente informativo e educacional, não constituindo parecer legal ou consultoria jurídica personalizada.*`,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
    author: "Maurício Cavalheiro Braga",
    category: "Direito Imobiliário",
    readTime: "4 min de leitura",
    status: "published",
    createdAt: "2026-07-10T14:30:00Z",
    seoTitle: "Auditoria Jurídica na Compra de Imóveis | Dr. Maurício Braga",
    seoDescription: "Descubra os riscos jurídicos ao comprar um imóvel sem auditoria documental prévia (Due Diligence). Saiba como se proteger.",
    tags: ["Compra e Venda", "Imobiliário", "Due Diligence", "Segurança Contratual"]
  }
];

export const seedSettings: GeneralSettings = {
  name: "Maurício Cavalheiro Braga",
  oab: "OAB/RS 83.019",
  whatsapp: "51993581601",
  phone: "(51) 3224-8319",
  email: "contato@cavalheirobraga.adv.br",
  address: "Av. Carlos Gomes, 111, Sala 1402 - Auxiliadora, Porto Alegre - RS, 90480-003",
  instagram: "https://www.instagram.com/mauriciocavalheirobraga/",
  linkedin: "https://www.linkedin.com/in/mauricio-cavalheiro-braga/",
  seoTitle: "Maurício Cavalheiro Braga | Advocacia Premium Porto Alegre",
  seoDescription: "Escritório de advocacia especializado em Direito Imobiliário de Alto Padrão, Planejamento Sucessório e Gestão Patrimonial. Atuação preventiva e consultiva baseada na excelência.",
  logoSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Monograma caligráfico MB -->
  <path d="M 25 75 C 25 45, 30 25, 45 25 C 50 25, 55 35, 48 50 C 42 62, 35 70, 48 70 C 58 70, 78 68, 78 52 C 78 40, 68 40, 58 40 C 65 40, 75 35, 75 25 C 75 18, 65 18, 55 24" />
</svg>`,
  bannerTitle: "EXCELÊNCIA TÉCNICA E SEGURANÇA JURÍDICA PATRIMONIAL",
  bannerSubtitle: "Assessoria estratégica voltada à preservação de patrimônio, governança corporativa e transações imobiliárias premium."
};
