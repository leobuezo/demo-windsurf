export type Post = {
  id: number;
  title: string;
  excerpt: string;
  href: string;
  slug: string;
  image: string;
  content: string[];
};

export const posts: Post[] = [
  {
    id: 1,
    title: "Platzi - Cómo construir un side project sólido",
    excerpt: "Pasos accionables para lanzar una idea sin perder el foco en la ejecución.",
    href: "/blog/side-project",
    slug: "side-project",
    image: "/vercel.svg",
    content: [
      "Crear un side project sólido empieza con un problema concreto y pequeño. Define un caso de uso, una audiencia y una métrica simple para medir si la solución aporta valor.",
      "Construye en iteraciones cortas: prototipo, valida con usuarios reales, ajusta y vuelve a lanzar. Mantén el alcance limitado para aprender rápido sin abrumarte.",
      "Documenta tus decisiones. Eso te permitirá avanzar con claridad y, si decides abrir el proyecto, facilitará que otros colaboren o te den feedback accionable.",
    ],
  },
  {
    id: 2,
    title: "Guía de productividad para developers",
    excerpt: "Rutinas, herramientas y hábitos que mejoran tu día a día programando.",
    href: "/blog/productividad",
    slug: "productividad",
    image: "/next.svg",
    content: [
      "La productividad sostenida se basa en reducir fricción. Agrupa contextos, automatiza tareas repetitivas y deja por escrito las definiciones de listo de tu trabajo.",
      "Bloquea tiempo para tareas profundas y protege esas horas. Comunica a tu equipo cuándo estás enfocado y cuándo estás disponible para colaborar.",
      "Cierra cada jornada con un plan breve para el día siguiente: tres prioridades, una verificación de pendientes y un minuto para limpiar tu tablero o inbox.",
    ],
  },
  {
    id: 3,
    title: "El futuro del AI-first development",
    excerpt: "Cómo integrar IA en tu flujo sin sacrificar la calidad del código.",
    href: "/blog/ai-first",
    slug: "ai-first",
    image: "/file.svg",
    content: [
      "El desarrollo AI-first exige definir claramente qué tareas delegas a modelos y cuáles permanecen bajo control humano. Diseña revisiones y límites explícitos.",
      "Usa IA para acelerar exploración, documentación y refactors, pero mantén ownership de la arquitectura y las decisiones de negocio.",
      "Evalúa con métricas de calidad: tests, seguridad y consistencia de la experiencia. La IA debe aumentar la velocidad sin degradar el producto.",
    ],
  },
  {
    id: 4,
    title: "Diseñando UX para productos técnicos",
    excerpt: "Buenas prácticas para que soluciones complejas se sientan simples y usables.",
    href: "/blog/ux-tech",
    slug: "ux-tech",
    image: "/globe.svg",
    content: [
      "En productos técnicos, la UX debe traducir complejidad en controles claros. Empieza por mapear flujos críticos y reducir pasos innecesarios.",
      "Prioriza estados vacíos y mensajes de error útiles. Educar al usuario en contexto evita tickets y mejora la percepción de soporte.",
      "Prototipa con usuarios reales de tu dominio. Su feedback mostrará dónde el lenguaje o las jerarquías de información aún generan fricción.",
    ],
  },
  {
    id: 5,
    title: "Arquitecturas escalables sin complicarse",
    excerpt: "Patrones sencillos para crecer productos sin sacrificar velocidad.",
    href: "/blog/arquitecturas",
    slug: "arquitecturas",
    image: "/vercel.svg",
    content: [
      "Escalar sin complicarse significa elegir patrones que tu equipo pueda mantener. Evita sobre-ingeniería y favorece límites claros entre módulos.",
      "Observa y registra: métricas de performance, logs y trazas. Sin visibilidad, la complejidad crece silenciosa.",
      "Estandariza decisiones: cómo versionas APIs, cómo gestionas migrations y cómo defines contratos entre servicios.",
    ],
  },
  {
    id: 6,
    title: "Playbook de entrega continua",
    excerpt: "Checklist práctico para llevar cambios a producción con confianza.",
    href: "/blog/entrega-continua",
    slug: "entrega-continua",
    image: "/next.svg",
    content: [
      "La entrega continua requiere pipelines predecibles: lint, tests, build y despliegue automatizados en cada cambio.",
      "Diseña feature flags para lanzar de forma gradual y revertir rápido. Eso reduce riesgo y acelera el aprendizaje en producción.",
      "Documenta runbooks de incidentes y postmortems accionables. La cultura de revisión constante mantiene la confianza del equipo y del negocio.",
    ],
  },
];
