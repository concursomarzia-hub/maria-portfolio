"use client";

import { useState } from "react";

type Lang = "en" | "es";

type BilingualText = {
  en: string;
  es: string;
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");

  const t = {
    heroTag: { en: "Portfolio", es: "Portfolio" },
    subtitle: {
      en: "HR Operations, customer support, and international coordination with a strong focus on structure, efficiency, and people-centered processes.",
      es: "Operaciones de RR. HH., atención al cliente y coordinación internacional, con un fuerte enfoque en la estructura, la eficiencia y los procesos centrados en las personas.",
    },
    intro: {
      en: "I help organizations build clearer systems, improve internal operations, and support teams in fast-paced, international environments.",
      es: "Ayudo a las organizaciones a construir sistemas más claros, mejorar sus operaciones internas y apoyar a los equipos en entornos internacionales y dinámicos.",
    },
    contact: { en: "Contact me", es: "Contactar" },
    linkedin: { en: "LinkedIn", es: "LinkedIn" },
    profile: { en: "Profile", es: "Perfil" },
    location: { en: "Location", es: "Ubicación" },
    focus: { en: "Focus", es: "Enfoque" },
    languagesLabel: { en: "Languages", es: "Idiomas" },
    email: { en: "Email", es: "Email" },
    aboutTag: { en: "About", es: "Sobre mí" },
    aboutTitle: { en: "Professional profile", es: "Perfil profesional" },
    aboutText: {
      en: "Multilingual professional with experience across HR operations, customer support, training, and international coordination. My work is centered on improving efficiency, reducing operational friction, and building clear, scalable processes that support both teams and business growth.",
      es: "Profesional multilingüe con experiencia en operaciones de RR. HH., atención al cliente, formación y coordinación internacional. Mi trabajo se centra en mejorar la eficiencia, reducir la fricción operativa y crear procesos claros y escalables que apoyen tanto a los equipos como al crecimiento del negocio.",
    },
    expTag: { en: "Experience", es: "Experiencia" },
    expTitle: { en: "Professional background", es: "Trayectoria profesional" },
    skillsTag: { en: "Skills", es: "Habilidades" },
    skillsTitle: { en: "Core strengths", es: "Fortalezas principales" },
    aiTag: { en: "AI & Digital Skills", es: "IA y habilidades digitales" },
    aiTitle: { en: "Tools I use", es: "Herramientas que utilizo" },
    howTag: { en: "How I work", es: "Cómo trabajo" },
    howTitle: { en: "Professional approach", es: "Enfoque profesional" },
    eduTag: { en: "Education", es: "Formación" },
    eduTitle: { en: "Academic background", es: "Trayectoria académica" },
    commTitle: { en: "Communication", es: "Comunicación" },
    caseTag: { en: "Case Studies", es: "Casos de estudio" },
    caseTitle: { en: "Selected impact", es: "Impacto destacado" },
    problem: { en: "Problem", es: "Problema" },
    changed: { en: "What changed", es: "Qué cambió" },
    impact: { en: "Impact", es: "Impacto" },
    contactTag: { en: "Contact", es: "Contacto" },
    contactTitle: { en: "Let’s connect", es: "Hablemos" },
    contactText: {
      en: "I’m open to opportunities in HR operations, employee support, people coordination, customer support, and international administrative roles.",
      es: "Estoy abierta a oportunidades en operaciones de RR. HH., soporte al empleado, coordinación de personas, atención al cliente y funciones administrativas internacionales.",
    },
  } as const;

  const workStyle = [
    {
      title: { en: "Ambitious", es: "Ambiciosa" },
      text: {
        en: "I like taking ownership, improving how things work, and contributing beyond the immediate scope of my role.",
        es: "Me gusta asumir responsabilidad, mejorar cómo funcionan las cosas y aportar más allá del alcance inmediato de mi puesto.",
      },
    },
    {
      title: { en: "Fast learner", es: "Aprendo rápido" },
      text: {
        en: "I adapt quickly to new tools and environments. I built this portfolio website with the support of AI tools and a strong learning mindset.",
        es: "Me adapto rápido a nuevas herramientas y entornos. Construí esta página web con apoyo de herramientas de IA y una mentalidad fuerte de aprendizaje.",
      },
    },
    {
      title: { en: "Organized", es: "Organizada" },
      text: {
        en: "I bring structure to complex processes and enjoy creating clarity where there is ambiguity or operational friction.",
        es: "Aporto estructura a procesos complejos y disfruto creando claridad donde hay ambigüedad o fricción operativa.",
      },
    },
    {
      title: { en: "Proactive", es: "Proactiva" },
      text: {
        en: "I naturally look for opportunities to improve systems, anticipate needs, and solve problems before they escalate.",
        es: "Busco de forma natural oportunidades para mejorar sistemas, anticipar necesidades y resolver problemas antes de que escalen.",
      },
    },
    {
      title: { en: "Reliable", es: "Fiable" },
      text: {
        en: "I care about consistency, follow-through, and building trust through thoughtful, detail-oriented work.",
        es: "Valoro la constancia, el seguimiento y la confianza que se construye con un trabajo cuidadoso y orientado al detalle.",
      },
    },
  ];

  const experience = [
  {
    role: { en: "Travel Manager & HR Operations Associate", es: "Travel Manager y Operaciones de RR. HH." },
    company: "Zennio",
    period: "2025–2026",
    points: {
      en: [
        "Supported HR operations across interview coordination, international hires, onboarding, and employee travel.",
        "Managed visa and work permit processes end-to-end, coordinating with embassies and resolving complex cases.",
        "Acted as first point of contact for international clients, organizing factory visits and travel logistics.",
        "Handled administrative operations including invoice management and supplier coordination.",
        "Identified operational gaps and implemented structural improvements (travel policy, company directory).",
        "Led the implementation of TravelPerk from scratch, improving cost control and streamlining booking and expense processes.",
        "Owned day-to-day HR and workplace operations, ensuring smooth coordination across teams and partners.",
      ],
      es: [
        "Apoyo a operaciones de RR. HH. incluyendo entrevistas, contratación internacional, onboarding y viajes.",
        "Gestión completa de visados y permisos de trabajo, coordinando con embajadas y resolviendo casos complejos.",
        "Primer punto de contacto para clientes internacionales, organizando visitas y logística de viajes.",
        "Gestión administrativa: facturación y coordinación con proveedores.",
        "Identificación de mejoras e implementación de soluciones (política de viajes, directorio interno).",
        "Implantación de TravelPerk desde cero, optimizando costes y procesos.",
        "Gestión diaria de operaciones de RR. HH. y coordinación interna.",
      ],
    },
  },
  {
    role: { en: "Cabin Crew", es: "Tripulación de cabina" },
    company: "Ryanair (Buzz Air)",
    period: "2023–2025",
    points: {
      en: [
        "Ensured passenger safety while delivering high-quality customer service in a fast-paced environment.",
        "Handled emergency situations and complied with strict safety protocols.",
        "Maintained a flawless attendance record with zero incidents.",
        "Participated in safety meetings and supported implementation of new regulations across Europe.",
      ],
      es: [
        "Garantía de seguridad de pasajeros y atención al cliente en entorno internacional.",
        "Gestión de emergencias cumpliendo protocolos estrictos.",
        "Historial impecable sin incidencias.",
        "Participación en implementación de nuevas normativas de seguridad.",
      ],
    },
  },
  {
    role: { en: "Booking Advisor", es: "Asesora de reservas" },
    company: "Disneyland Paris",
    period: "2022–2023",
    points: {
      en: [
        "Provided customer support across French, Spanish, and English markets.",
        "Delivered tailored solutions and enhanced customer experience.",
        "Recognized as Top Performer in over 90% of evaluations.",
        "Handled complaints and contributed to sales performance.",
      ],
      es: [
        "Atención al cliente en mercados francés, español e inglés.",
        "Soluciones personalizadas y mejora de experiencia.",
        "Top performer en más del 90% de evaluaciones.",
        "Gestión de incidencias y apoyo a ventas.",
      ],
    },
  },
  {
    role: { en: "Language Teacher", es: "Profesora de idiomas" },
    company: "Erasmus & Public Schools",
    period: "2019–2023",
    points: {
      en: [
        "Delivered French, Spanish, and English lessons in international environments.",
        "Managed classes independently, including planning and organization.",
        "Created structured and engaging learning experiences.",
      ],
      es: [
        "Enseñanza de francés, español e inglés en entornos internacionales.",
        "Gestión completa de clases de forma autónoma.",
        "Creación de experiencias de aprendizaje estructuradas.",
      ],
    },
  },
];

  const caseStudies = [
    {
      title: {
        en: "From Manual Travel Coordination to a Scalable System",
        es: "De una gestión manual de viajes a un sistema escalable",
      },
      intro: {
        en: "Transforming a time-consuming operational process into a structured and scalable solution.",
        es: "Transformar un proceso operativo lento en una solución estructurada y escalable.",
      },
      line: {
        en: "I led the implementation of TravelPerk to reduce workload, improve efficiency, and support company growth.",
        es: "Lideré la implantación de TravelPerk para reducir carga administrativa, mejorar la eficiencia y acompañar el crecimiento de la empresa.",
      },
      problem: {
        en: "Business travel was being handled manually through supplier emails, invoice follow-ups, booking changes, and time zone delays. As travel volume increased, the process became difficult to manage efficiently and was no longer sustainable for a growing company.",
        es: "Los viajes de empresa se gestionaban manualmente mediante emails a proveedores, seguimiento de facturas, cambios de reservas y retrasos por diferencias horarias. A medida que aumentó el volumen de viajes, el proceso dejó de ser sostenible para una empresa en crecimiento.",
      },
      changed: {
        en: "I identified TravelPerk as the right solution, built the proposal, aligned with HR, Finance, and Legal, and coordinated directly with the provider. I configured the platform, introduced the new workflow, and trained employees to ensure adoption.",
        es: "Identifiqué TravelPerk como la solución adecuada, preparé la propuesta, alineé a RR. HH., Finanzas y Legal, y coordiné directamente con el proveedor. Configuré la plataforma, introduje el nuevo flujo de trabajo y formé a los empleados para asegurar su adopción.",
      },
      impact: {
        en: "The process became faster, more centralized, and easier to scale. Administrative workload was significantly reduced, internal coordination improved, and the company gained a more efficient travel management system.",
        es: "El proceso se volvió más rápido, más centralizado y más fácil de escalar. La carga administrativa se redujo significativamente, mejoró la coordinación interna y la empresa ganó un sistema de gestión de viajes mucho más eficiente.",
      },
      outcome: {
        en: "€50K annual savings · Efficiency · Scalability · Process Improvement",
        es: "€50K de ahorro anual · Eficiencia · Escalabilidad · Mejora de procesos",
      },
    },
    {
      title: {
        en: "Building Internal Structure: Directory & Travel Policy",
        es: "Creación de estructura interna: directorio y política de viajes",
      },
      intro: {
        en: "Creating internal clarity and structure where key tools and guidelines did not yet exist.",
        es: "Crear claridad y estructura interna donde aún no existían herramientas ni directrices clave.",
      },
      line: {
        en: "I created foundational resources that improved communication, autonomy, and consistency across teams.",
        es: "Creé recursos fundamentales que mejoraron la comunicación, la autonomía y la consistencia entre equipos.",
      },
      problem: {
        en: "When I joined the company, there was no company directory and no travel policy. Employees often had to ask colleagues individually to find the right contact person or understand how processes should work, which created interruptions, inefficiencies, and inconsistency.",
        es: "Cuando me incorporé a la empresa, no existía ni un directorio interno ni una política de viajes. Los empleados tenían que preguntar a compañeros individualmente para saber con quién contactar o cómo funcionaban los procesos, lo que generaba interrupciones, ineficiencias e inconsistencia.",
      },
      changed: {
        en: "I identified both gaps and took the initiative to address them. With support from IT and managers, I created the first company directory. In parallel, I developed the first travel policy in collaboration with HR, Finance, Marketing, and other stakeholders.",
        es: "Detecté ambas carencias y tomé la iniciativa para resolverlas. Con apoyo de IT y managers, creé el primer directorio interno. En paralelo, desarrollé la primera política de viajes en colaboración con RR. HH., Finanzas, Marketing y otros departamentos.",
      },
      impact: {
        en: "Communication became faster and more transparent, employees gained more autonomy, and internal processes became more structured and reliable. These tools helped create a stronger operational foundation for a growing business.",
        es: "La comunicación se volvió más rápida y transparente, los empleados ganaron autonomía y los procesos internos se volvieron más estructurados y fiables. Estas herramientas ayudaron a crear una base operativa más sólida para una empresa en crecimiento.",
      },
      outcome: {
        en: "Clarity · Structure · Communication · Standardization",
        es: "Claridad · Estructura · Comunicación · Estandarización",
      },
    },
    {
      title: {
        en: "Driving Continuous Learning from Operational Incidents",
        es: "Impulsando el aprendizaje continuo a partir de incidencias operativas",
      },
      intro: {
        en: "Turning isolated training content into a more continuous learning practice.",
        es: "Convertir contenidos aislados de formación en una práctica de aprendizaje continuo.",
      },
      line: {
        en: "I proposed a more proactive approach to learning from mistakes and operational incidents.",
        es: "Propuse un enfoque más proactivo para aprender de errores e incidencias operativas.",
      },
      problem: {
        en: "At Buzz Air, incident-based case studies were mainly reviewed during formal training sessions that took place once a year. This limited the ability to reinforce learning consistently and reduced opportunities to prevent repeated mistakes.",
        es: "En Buzz Air, los casos basados en incidencias se revisaban principalmente durante formaciones formales que tenían lugar una vez al año. Esto limitaba la posibilidad de reforzar el aprendizaje de forma constante y reducía oportunidades para prevenir errores repetidos.",
      },
      changed: {
        en: "I proposed reviewing incidents more regularly so that teams could learn from real situations throughout the year, not only during annual training. The proposal was accepted by my trainer and later implemented more broadly across the company.",
        es: "Propuse revisar incidencias con más frecuencia para que los equipos pudieran aprender de situaciones reales durante todo el año y no solo en la formación anual. La propuesta fue aceptada por mi formadora y más tarde implantada a mayor escala en la empresa.",
      },
      impact: {
        en: "The company strengthened its learning culture, increased operational awareness, and created more continuous opportunities for improvement. This helped reinforce best practices and supported a stronger safety mindset.",
        es: "La empresa reforzó su cultura de aprendizaje, aumentó la conciencia operativa y creó más oportunidades continuas de mejora. Esto ayudó a consolidar buenas prácticas y una mentalidad de seguridad más sólida.",
      },
      outcome: {
        en: "Continuous Learning · Safety · Awareness · Improvement Culture",
        es: "Aprendizaje continuo · Seguridad · Conciencia operativa · Cultura de mejora",
      },
    },
  ];

  const skills: Record<Lang, string[]> = {
    en: [
      "HR Operations",
      "Customer Support",
      "Process Improvement",
      "Travel Management",
      "Zendesk",
      "Cross-functional Collaboration",
      "Problem Solving",
      "Organization",
      "Microsoft Office",
      "Notion",
      "Canva",
    ],
    es: [
      "Operaciones de RR. HH.",
      "Atención al cliente",
      "Mejora de procesos",
      "Gestión de viajes",
      "Zendesk",
      "Colaboración interdepartamental",
      "Resolución de problemas",
      "Organización",
      "Microsoft Office",
      "Notion",
      "Canva",
    ],
  };

  const aiSkills: Record<Lang, string[]> = {
    en: ["ChatGPT", "Claude", "Prompt Engineering", "Workflow Optimization with AI", "AI-Assisted Research", "Content Generation"],
    es: ["ChatGPT", "Claude", "Prompt engineering", "Optimización de flujos con IA", "Investigación asistida por IA", "Generación de contenido"],
  };

  const languages = ["Spanish · Native", "English · C2", "French · C1", "German · Basic", "Lithuanian · Basic"];

  const education: Record<Lang, string[]> = {
    en: [
      "Master’s Degree in Education and Teaching · UDIMA · 2024–2025",
      "Bachelor’s Degree in English Studies · Complutense University of Madrid",
    ],
    es: [
      "Máster en Educación y Enseñanza · UDIMA · 2024–2025",
      "Grado en Estudios Ingleses · Universidad Complutense de Madrid",
    ],
  };

  const text = (item: BilingualText) => item[lang];

  return (
    <>
      <style jsx global>{`
        @keyframes softMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .soft-marquee-track {
          display: inline-flex;
          min-width: 200%;
          animation: softMarquee 18s linear infinite;
        }
      `}</style>
    <main className="min-h-screen bg-gradient-to-b from-rose-50 via-stone-50 to-stone-50 text-stone-900">
      <div className="sticky top-0 z-50 border-b border-rose-100/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <p className="text-sm font-medium tracking-[0.2em] text-stone-500">MARÍA MERINO</p>
          <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-stone-950 px-2 py-2 text-sm text-white shadow-sm">
            <button
              onClick={() => setLang("en")}
              className={`rounded-full px-3 py-2 transition ${lang === "en" ? "bg-rose-300 font-medium text-stone-950" : "text-stone-300"}`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("es")}
              className={`rounded-full px-3 py-2 transition ${lang === "es" ? "bg-rose-300 font-medium text-stone-950" : "text-stone-300"}`}
            >
              ES
            </button>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 pb-14 pt-20 md:pb-20 md:pt-28">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.9fr] md:items-center">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-rose-400">{text(t.heroTag)}</p>
            <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">María Merino</h1>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-stone-700 md:text-2xl md:leading-10">{text(t.subtitle)}</p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600">{text(t.intro)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="mailto:mariaxmerino@gmail.com" className="rounded-full bg-rose-400 px-6 py-3 text-sm font-medium text-white transition hover:bg-rose-500">
                {text(t.contact)}
              </a>
              <a
                href="https://www.linkedin.com/in/marmercv/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-rose-200 bg-white px-6 py-3 text-sm font-medium text-stone-800 transition hover:bg-rose-50"
              >
                {text(t.linkedin)}
              </a>
            </div>

            <div className="mt-10 overflow-hidden rounded-full border border-rose-100 bg-white/70 py-4 shadow-sm">
              <div className="soft-marquee-track whitespace-nowrap text-xs font-medium uppercase tracking-[0.28em] text-stone-500 md:text-sm">
                <span className="px-6">HR Operations</span>
                <span className="px-6">People Support</span>
                <span className="px-6">Process Improvement</span>
                <span className="px-6">International Coordination</span>
                <span className="px-6">Customer Support</span>
                <span className="px-6">AI Tools</span>
                <span className="px-6">HR Operations</span>
                <span className="px-6">People Support</span>
                <span className="px-6">Process Improvement</span>
                <span className="px-6">International Coordination</span>
                <span className="px-6">Customer Support</span>
                <span className="px-6">AI Tools</span>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.profile)}</p>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-sm text-stone-500">{text(t.location)}</p>
                <p className="mt-1 text-lg font-medium">Klaipėda, Lithuania</p>
              </div>
              <div>
                <p className="text-sm text-stone-500">{text(t.focus)}</p>
                <p className="mt-1 text-lg font-medium">HR Operations · Employee Support · Process Improvement</p>
              </div>
              <div>
                <p className="text-sm text-stone-500">{text(t.languagesLabel)}</p>
                <p className="mt-1 text-lg font-medium">Spanish, English, French</p>
              </div>
              <div>
                <p className="text-sm text-stone-500">{text(t.email)}</p>
                <p className="mt-1 break-all text-lg font-medium">mariaxmerino@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm md:p-10">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.aboutTag)}</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{text(t.aboutTitle)}</h2>
          <p className="mt-6 max-w-4xl text-base leading-8 text-stone-600 md:text-lg">{text(t.aboutText)}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.expTag)}</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{text(t.expTitle)}</h2>
        </div>
        <div className="grid gap-6">
          {experience.map((job) => (
            <article key={job.company + job.period + job.role.en} className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold">{text(job.role)}</h3>
                  <p className="mt-1 text-stone-600">{job.company}</p>
                </div>
                <span className="rounded-full bg-rose-50 px-4 py-2 text-sm text-stone-600">{job.period}</span>
              </div>
              <ul className="mt-6 grid gap-3 text-base leading-7 text-stone-600">
                {job.points[lang].map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-rose-300" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8 md:grid-cols-2">
        <div className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.skillsTag)}</p>
          <h2 className="mt-3 text-3xl font-semibold">{text(t.skillsTitle)}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {skills[lang].map((skill) => (
              <span key={skill} className="rounded-full border border-rose-100 bg-rose-50/50 px-4 py-2 text-sm text-stone-700">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.aiTag)}</p>
          <h2 className="mt-3 text-3xl font-semibold">{text(t.aiTitle)}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {aiSkills[lang].map((skill) => (
              <span key={skill} className="rounded-full border border-rose-100 bg-rose-50/50 px-4 py-2 text-sm text-stone-700">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm md:p-10">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.howTag)}</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{text(t.howTitle)}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {workStyle.map((item) => (
              <div key={item.title.en} className="rounded-2xl border border-rose-100 bg-rose-50/50 p-5">
                <h3 className="text-lg font-semibold text-stone-900">{text(item.title)}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{text(item.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-2">
        <div className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.eduTag)}</p>
          <h2 className="mt-3 text-3xl font-semibold">{text(t.eduTitle)}</h2>
          <div className="mt-6 grid gap-4 text-base leading-7 text-stone-600">
            {education[lang].map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.languagesLabel)}</p>
          <h2 className="mt-3 text-3xl font-semibold">{text(t.commTitle)}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {languages.map((language) => (
              <span key={language} className="rounded-full border border-rose-100 bg-rose-50/50 px-4 py-2 text-sm text-stone-700">
                {language}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.25em] text-rose-400">{text(t.caseTag)}</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{text(t.caseTitle)}</h2>
        </div>
        <div className="grid gap-6">
          {caseStudies.map((cs) => (
            <article key={cs.title.en} className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-sm md:p-10">
              <h3 className="text-2xl font-semibold md:text-3xl">{text(cs.title)}</h3>
              <p className="mt-3 text-base text-stone-500">{text(cs.intro)}</p>
              <p className="mt-4 text-lg italic leading-8 text-stone-700">{text(cs.line)}</p>
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl bg-rose-50/50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">{text(t.problem)}</p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{text(cs.problem)}</p>
                </div>
                <div className="rounded-2xl bg-rose-50/50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">{text(t.changed)}</p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{text(cs.changed)}</p>
                </div>
                <div className="rounded-2xl bg-rose-50/50 p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">{text(t.impact)}</p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{text(cs.impact)}</p>
                </div>
              </div>
              <p className="mt-8 text-base font-semibold text-stone-900 md:text-lg">{text(cs.outcome)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <div className="rounded-[2rem] border border-rose-100 bg-gradient-to-br from-stone-900 to-rose-900 p-8 text-white shadow-sm md:p-10">
          <p className="text-sm uppercase tracking-[0.25em] text-stone-300">{text(t.contactTag)}</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{text(t.contactTitle)}</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-stone-300">{text(t.contactText)}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <a href="mailto:mariaxmerino@gmail.com" className="rounded-2xl bg-white/10 p-5 transition hover:bg-white/15">
              <p className="text-sm text-stone-300">Email</p>
              <p className="mt-2 font-medium">mariaxmerino@gmail.com</p>
            </a>
            <a href="https://www.linkedin.com/in/marmercv/" target="_blank" rel="noreferrer" className="rounded-2xl bg-white/10 p-5 transition hover:bg-white/15">
              <p className="text-sm text-stone-300">LinkedIn</p>
              <p className="mt-2 font-medium">linkedin.com/in/marmercv</p>
            </a>
            <div className="rounded-2xl bg-white/10 p-5">
              <p className="text-sm text-stone-300">{text(t.location)}</p>
              <p className="mt-2 font-medium">Klaipėda, Lithuania</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
