import { IEducation } from "@/interfaces/education.interface";
import { IExperience } from "@/interfaces/experience.interface";
import { IProject } from "@/interfaces/project.interface";

import { Locale } from "./config";

const present = { fr: "aujourd’hui", en: "present", pt: "presente" };
const alfredStack = ["React", "Python", "AWS", "Terraform", "GitLab", "Sonar"];

export function getExperiences(locale: Locale): IExperience[] {
  return [
    {
      companyName: "Karre",
      role: {
        fr: "Consultant full-stack et Lead Front chez Crédit Agricole",
        en: "Full-stack consultant and frontend lead at Crédit Agricole",
        pt: "Consultor full-stack e líder de frontend no Crédit Agricole",
      }[locale],
      dates: ["2025", present[locale]],
      description: {
        fr: "Je pilote l’architecture React d’Alfred, la plateforme interne de conversation avec une IA et de gestion des connaissances du Crédit Agricole. Déployée auprès de 18 000 utilisateurs, elle demande un suivi continu des performances. Je définis les standards de qualité du code, accompagne les développeurs et contrôle les livraisons.",
        en: "I lead the React architecture for Alfred, Crédit Agricole’s internal AI chat and knowledge management platform. It has been rolled out to 18,000 users. I set standards for performance and maintainability, support developers and review releases.",
        pt: "Lidero a arquitetura React do Alfred, plataforma interna de chat com IA e gestão do conhecimento do Crédit Agricole, disponibilizada a 18.000 usuários. Defino padrões de desempenho e manutenção do código, apoio a equipe técnica e acompanho a qualidade das entregas.",
      }[locale],
      skills: alfredStack,
    },
    {
      companyName: "YSO Corp",
      role: {
        fr: "Développeur full-stack et responsable de projet",
        en: "Full-stack developer and project lead",
        pt: "Desenvolvedor full-stack e responsável por projetos",
      }[locale],
      dates: ["2020", "2025"],
      description: {
        fr: "J’ai piloté des projets web et mobiles, du cadrage avec les clients internationaux à la mise en production. Pour BIC, Voodoo et les équipes internes, j’ai développé les interfaces et les API, conçu les bases de données et géré l’infrastructure cloud.",
        en: "I led web and mobile projects from gathering requirements with international clients to production deployment. For BIC, Voodoo and internal teams, I built interfaces and APIs, designed databases and managed cloud infrastructure.",
        pt: "Liderei projetos web e móveis desde a definição dos requisitos com clientes internacionais até a entrada em produção. Para BIC, Voodoo e equipes internas, desenvolvi interfaces e APIs, modelei bancos de dados e gerenciei a infraestrutura na nuvem.",
      }[locale],
      skills: [...new Set(getProjects(locale).filter(project => project.period && project.name !== "Alfred").flatMap(project => project.stack))],
    },
    {
      companyName: "ADES",
      role: {
        fr: "Développeur full-stack C# / .NET en alternance",
        en: "C# / .NET full-stack developer · Apprenticeship",
        pt: "Desenvolvedor full-stack C# / .NET · Aprendizagem profissional",
      }[locale],
      dates: ["2017", "2020"],
      description: {
        fr: "J’ai conçu et développé un service d’assistance et un CRM sur ordinateur et sur le web pour gérer les projets, les tickets, la facturation et les demandes clients. J’ai également créé une application mobile qui centralise les calendriers des techniciens réseau.",
        en: "I built a desktop and web service desk and CRM for managing projects, tickets, billing and customer requests. I also developed a mobile app that brings network technicians’ calendars together.",
        pt: "Desenvolvi um sistema de suporte e CRM para desktop e web que gerencia projetos, chamados, faturamento e solicitações de clientes. Também criei um aplicativo móvel que reúne as agendas dos técnicos de rede.",
      }[locale],
      skills: ["C#", ".NET", "WPF", "LINQ", "SQL Server", "Xamarin", "Azure", "Microsoft Graph"],
    },
    {
      companyName: "YSO Corp",
      role: { fr: "Développeur AngularJS · Stage", en: "AngularJS developer · Internship", pt: "Desenvolvedor AngularJS · Estágio" }[locale],
      dates: ["2016", null],
      description: {
        fr: "J’ai développé une API de test pour automatiser la validation des fonctionnalités et créé une application WordPress pour MyGSMData.",
        en: "I developed a test API to automate feature validation and built a WordPress application for MyGSMData.",
        pt: "Desenvolvi uma API de testes para automatizar a validação de funcionalidades e criei uma aplicação WordPress para o MyGSMData.",
      }[locale],
      skills: ["AngularJS", "WordPress", "API"],
    },
    {
      companyName: "Mairie de Villiers-le-Bel",
      role: { fr: "Administrateur réseau · Stage", en: "Network administrator · Internship", pt: "Administrador de redes · Estágio" }[locale],
      dates: ["2013", "2015"],
      description: {
        fr: "J’ai participé à l’administration des serveurs, à la sécurisation des données et au renouvellement du parc informatique de la mairie.",
        en: "I helped administer servers, secure data and replace IT equipment for the town council.",
        pt: "Apoiei a administração de servidores, a proteção dos dados e a renovação dos equipamentos de informática da prefeitura.",
      }[locale],
      skills: ["Windows", "Active Directory"],
    },
  ];
}

export function getEducations(locale: Locale): IEducation[] {
  if (locale === "fr") {
    return [
      { diploma: "Titre RNCP Niveau 7 (BAC+5) EIAL", school: "ScholaNova", city: "Paris", yearStart: "2019", yearEnd: "2020", field: "Expert en Ingénierie et Architecture Logicielle" },
      { diploma: "Titre RNCP Niveau 6 (BAC+4) DAI", school: "ScholaNova", city: "Paris", yearStart: "2018", yearEnd: "2019", field: "Concepteur-Développeur Applicatif et Internet" },
      { diploma: "Licence Professionnelle MICDTL", school: "Paris 13 / IUT de Paris Descartes", city: "Villetaneuse", yearStart: "2017", yearEnd: "2018", field: "Métiers de l'Informatique : Conception, Développement, Test de Logiciels" },
      { diploma: "BTS SNIR", school: "La Tourelle", city: "Sarcelles", yearStart: "2015", yearEnd: "2017", field: "Systèmes Numériques option Informatique et Réseaux" },
      { diploma: "Bac professionnel SENR", school: "La Tourelle", city: "Sarcelles", yearStart: "2012", yearEnd: "2015", field: "Systèmes Electroniques Numériques option Télécom et Réseaux" },
    ];
  }

  if (locale === "pt") {
    return [
      { diploma: "Título RNCP Nível 7 (equivalente a Mestrado) EIAL", school: "ScholaNova", city: "Paris", yearStart: "2019", yearEnd: "2020", field: "Especialista em Engenharia e Arquitetura de Software" },
      { diploma: "Título RNCP Nível 6 (Bacharelado+4) DAI", school: "ScholaNova", city: "Paris", yearStart: "2018", yearEnd: "2019", field: "Concepção e Desenvolvimento de Aplicações e Internet" },
      { diploma: "Licenciatura Profissional MICDTL", school: "Paris 13 / IUT de Paris Descartes", city: "Villetaneuse", yearStart: "2017", yearEnd: "2018", field: "Informática: Concepção, Desenvolvimento e Teste de Software" },
      { diploma: "Diploma Técnico Superior SNIR", school: "La Tourelle", city: "Sarcelles", yearStart: "2015", yearEnd: "2017", field: "Sistemas Digitais - Informática e Redes" },
      { diploma: "Bacharelado Profissional SENR", school: "La Tourelle", city: "Sarcelles", yearStart: "2012", yearEnd: "2015", field: "Sistemas Eletrônicos Digitais - Telecom e Redes" },
    ];
  }

  return [
    { diploma: "RNCP Level 7 (Master's equivalent) EIAL", school: "ScholaNova", city: "Paris", yearStart: "2019", yearEnd: "2020", field: "Software Engineering and Architecture Expert" },
    { diploma: "RNCP Level 6 (Bachelor+4) DAI", school: "ScholaNova", city: "Paris", yearStart: "2018", yearEnd: "2019", field: "Application and Internet Design & Development" },
    { diploma: "Professional Bachelor's Degree MICDTL", school: "Paris 13 / IUT de Paris Descartes", city: "Villetaneuse", yearStart: "2017", yearEnd: "2018", field: "Computer Science: Design, Development, and Software Testing" },
    { diploma: "Higher National Diploma SNIR", school: "La Tourelle", city: "Sarcelles", yearStart: "2015", yearEnd: "2017", field: "Digital Systems - IT and Networks" },
    { diploma: "Vocational Baccalaureate SENR", school: "La Tourelle", city: "Sarcelles", yearStart: "2012", yearEnd: "2015", field: "Digital Electronic Systems - Telecom and Networks" },
  ];
}

export function getProjects(locale: Locale): IProject[] {
  return [
    {
      name: "Alfred", client: "Crédit Agricole", period: "2025 – " + present[locale], status: "private",
      summary: {
        fr: "Chez Karre, je dirige le développement frontend de cette plateforme interne de chat IA et de gestion des connaissances. Déployée auprès de 18 000 utilisateurs, elle repose sur une architecture React dont je définis les standards de performance et de qualité.",
        en: "As frontend lead through Karre, I design the React architecture and set performance and quality standards for this internal AI chat and knowledge management platform, rolled out to 18,000 users.",
        pt: "Como líder de frontend pela Karre, defino a arquitetura React e os padrões de desempenho e qualidade desta plataforma interna de chat com IA e gestão do conhecimento, disponibilizada a 18.000 usuários.",
      }[locale],
      highlight: {
        fr: "Plateforme d’IA interne déployée auprès de 18 000 utilisateurs",
        en: "Internal AI platform rolled out to 18,000 users",
        pt: "Plataforma interna de IA disponibilizada a 18.000 usuários",
      }[locale],
      stack: alfredStack,
    },
    {
      name: "Design My BIC", client: "BIC", period: "2021 – 2024", status: "case-study",
      summary: {
        fr: "J’ai piloté et développé la plateforme de personnalisation de produits BIC pour les particuliers et les professionnels en Amérique du Nord, en France, en Italie et en Espagne.",
        en: "I led and developed BIC’s product customization platform for consumers and businesses in North America, France, Italy and Spain.",
        pt: "Liderei e desenvolvi a plataforma de personalização de produtos BIC para consumidores e empresas na América do Norte, França, Itália e Espanha.",
      }[locale],
      stack: ["Angular", "Node.js", "MySQL", "C# / .NET", "Docker", "Bitbucket", "Electron"],
    },
    {
      name: "Monster Playable", client: "YSO Corp", period: "2022 – 2024", status: "private",
      summary: {
        fr: "J’ai piloté le développement de l’outil de création de publicités interactives pour Creative Ads, IEC et Unity. Je gérais les interfaces, les API, les données, l’infrastructure et la relation client.",
        en: "I led development of an interactive ad creation tool for Creative Ads, IEC and Unity, covering the frontend, APIs, data, infrastructure and client relations.",
        pt: "Liderei o desenvolvimento da ferramenta de criação de anúncios interativos para Creative Ads, IEC e Unity. Fiquei responsável pelas interfaces, APIs, dados, infraestrutura e relacionamento com clientes.",
      }[locale],
      stack: ["TypeScript", "React", "Node.js", "Koa.js", "PostgreSQL", "Prisma", "AWS", "Terraform", "Kubernetes", "Docker", "Monorepo"],
    },
    {
      name: "Hit The Road", client: "LCE", period: "2024", status: "private",
      summary: {
        fr: "J’ai piloté et développé un outil de gestion du convoyage de véhicules avec suivi des convoyeurs en temps réel sur iOS et Android.",
        en: "I led and built a vehicle delivery management tool with real-time driver tracking on iOS and Android.",
        pt: "Liderei e desenvolvi uma ferramenta de gestão de transporte de veículos com acompanhamento dos motoristas em tempo real no iOS e Android.",
      }[locale],
      stack: ["React Native", "Expo", "Node.js", "Koa.js", "Sequelize", "PostgreSQL", "Angular", "Heroku", "iOS", "Android"],
    },
    {
      name: "Inovoiz", client: "Inovoiz", period: "2022 – 2023", status: "private",
      summary: {
        fr: "J’ai piloté et développé une application qui centralise les factures et récupère les données des comptes courants en temps réel via Powens.",
        en: "I led and built an application that centralizes invoices and retrieves current account data in real time through Powens.",
        pt: "Liderei e desenvolvi uma aplicação que centraliza faturas e consulta dados de contas correntes em tempo real via Powens.",
      }[locale],
      stack: ["Node.js", "Angular", "MongoDB", "Powens", "AWS", "Docker", "Bitbucket"],
    },
    {
      name: "Starliva", client: "YSO Corp", period: "2022", status: "private",
      summary: {
        fr: "J’ai dirigé et développé une application interne qui réunit DALL·E et Midjourney dans une interface simplifiée pour générer des images.",
        en: "I led and developed an internal app that brings DALL·E and Midjourney together in one streamlined interface for generating images.",
        pt: "Liderei e desenvolvi um aplicativo interno que reúne DALL·E e Midjourney em uma interface simples para gerar imagens.",
      }[locale],
      stack: ["React", "PostgreSQL", "AWS", "DALL·E", "Midjourney", "Discord"],
    },
    {
      name: "Blog Voodoo", client: "Voodoo", period: "2021", status: "case-study",
      summary: {
        fr: "J’ai développé la première version du blog de Voodoo, puis migré le site vers Nuxt.js et entièrement revu la deuxième version.",
        en: "I built the first version of Voodoo’s blog, then migrated it to Nuxt.js and overhauled the second version.",
        pt: "Desenvolvi a primeira versão do blog da Voodoo, depois migrei o site para Nuxt.js e reformulei a segunda versão.",
      }[locale],
      stack: ["Vue.js", "Nuxt.js", "Node.js", "Koa.js", "Sequelize", "PostgreSQL", "Contentful", "AWS"],
    },
    {
      name: "Gameutils", client: "YSO Corp", period: "2020 – 2021", status: "private",
      summary: {
        fr: "J’ai développé un outil interne pour déployer des jeux mobiles, suivre leur activité et analyser leurs statistiques.",
        en: "I developed an internal tool for deploying mobile games, monitoring activity and analyzing game statistics.",
        pt: "Desenvolvi uma ferramenta interna para publicar jogos móveis, acompanhar a atividade e analisar estatísticas.",
      }[locale],
      stack: ["TypeScript", "Angular", "PostgreSQL", "MongoDB", "Elasticsearch", "AWS", "Monorepo"],
    },
    {
      name: "YSO Network", client: "YSO Corp", status: "private",
      summary: {
        fr: "J’ai contribué à la plateforme interne de suivi des opérations et de collaboration entre les équipes produit.",
        en: "I contributed to an internal platform for product operations and collaboration across teams.",
        pt: "Contribuí para uma plataforma interna de acompanhamento das operações e colaboração entre as equipes de produto.",
      }[locale],
      stack: ["Nuxt.js", "Node.js", "PostgreSQL"],
    },
    {
      name: "Portfolio", client: "NG", status: "live", href: "https://portfolio.gomesnicolas.com/",
      summary: {
        fr: "J’ai créé ce portfolio trilingue avec Next.js, un paysage génératif et un formulaire de contact relié à Resend.",
        en: "I built this trilingual portfolio with Next.js, a generative landscape and a contact form powered by Resend.",
        pt: "Criei este portfólio trilíngue com Next.js, uma paisagem gerada por código e um formulário de contato integrado ao Resend.",
      }[locale],
      stack: ["Next.js", "TypeScript", "SCSS", "Resend"],
    },
  ];
}
