// {placeholders} are filled from config or computed values.
export const es = {
  meta: {
    title: 'Carlos Gosálbez, QA Lead y automatización de pruebas con IA',
    description: 'QA Lead en Alicante con más de {years} años en automatización y calidad. Pruebas autónomas con agentes de IA sobre Cypress y Playwright en un proyecto de banca.',
    locale: 'es_ES',
    loading: 'Cargando portafolio',
  },
  a11y: { skip: 'Saltar al contenido', nav: 'Navegación principal', menu: 'Menú', close: 'Cerrar', language: 'Idioma', footerNav: 'Navegación del pie', toDark: 'Activar modo oscuro', toLight: 'Activar modo claro', stack: 'Tecnologías' },
  nav: { ai: 'IA en QA', experience: 'Experiencia', projects: 'Proyectos', skills: 'Competencias', approach: 'Cómo trabajo', contact: 'Contacto' },
  actions: { contact: 'Contacta conmigo', linkedin: 'LinkedIn', top: 'Volver arriba' },
  location: 'Alicante, España',
  hero: {
    titleStart: 'QA Lead y',
    titleAccent: 'automatización',
    titleEnd: 'de pruebas con IA',
    intro: 'Más de {years} años en Everis (NTT DATA) y Accenture. Hoy automatizo las pruebas de un proyecto de banca con agentes de IA que las ejecutan de forma autónoma.',
  },
  highlights: {
    years: { title: '{years} años', body: 'de automatización de procesos, pruebas y calidad' },
    audits: { title: 'Auditorías y riesgos', body: 'Lidero la calidad en proyectos de arquitectura y desarrollo' },
    agents: { title: 'Pruebas autónomas con IA', body: 'Agentes sobre Cypress y Playwright en un proyecto de banca' },
    regression: { title: 'Regresión más corta', body: 'Contribuí a reducir sus tiempos y a ampliar la cobertura en mi proyecto actual' },
  },
  ai: {
    title: 'Agentes de IA que prueban de forma autónoma',
    intro: 'En un proyecto de banca, formo parte de un equipo que automatiza las pruebas de QA con agentes de IA: regresión, smoke y el resto de pruebas, ejecutadas de forma autónoma.',
    steps: {
      rules: { title: 'Skills e instrucciones', body: 'Cada agente trabaja con sus propias skills, instrucciones y reglas.' },
      agents: { title: 'Agentes de IA', body: 'Toman esas reglas y se encargan de las pruebas.' },
      run: { title: 'Cypress y Playwright', body: 'Las pruebas se ejecutan de forma autónoma.' },
      coverage: { title: 'Todo tipo de pruebas', body: 'Regresión, smoke y las demás pruebas de QA.' },
    },
  },
  experience: {
    title: 'De automatizar procesos a liderar calidad',
    present: 'Actualidad',
    companies: { accenture: 'Accenture España', everis: 'Everis España (NTT DATA)' },
    items: {
      lead: { stage: 'Liderazgo', role: 'QA Lead, Arquitectura y Calidad', detail: 'En un proyecto de banca, formo parte de un equipo que automatiza las pruebas de QA (regresión, smoke y más) con agentes de IA, con sus skills, instrucciones y reglas, que las ejecutan de forma autónoma con Cypress o Playwright. Además, lidero auditorías de calidad y gestión de riesgos, automatizo con XRAY y Selenium y gestiono pruebas manuales con Silk Central.' },
      architecture: { stage: 'Arquitectura', role: 'QA Analyst, Arquitectura y Calidad', detail: 'Aseguré la calidad de proyectos de arquitectura y desarrollo. Diseñé y configuré agentes de IA con GPT y Copilot para apoyar auditorías y el análisis de pruebas en Jira y Xray.' },
      automation: { stage: 'Automatización', role: 'QA Analyst y Test Automation Engineer', detail: 'Frameworks de automatización web y de escritorio con Katalon Studio, con Java, Groovy y Python en equipos Agile/Scrum.' },
      rpa: { stage: 'RPA', role: 'Desarrollador RPA', detail: 'Automatización de procesos con BluePrism y UiPath.' },
      rpaTesting: { stage: 'Inicio', role: 'Desarrollador RPA y testing', detail: 'Automatización y testing con Selenium, Java y Python en equipos multiculturales.' },
    },
    sectorsTitle: 'Sectores en los que he aportado',
    sectors: { health: 'Salud', transport: 'Transporte', retail: 'Comercio', banking: 'Banca' },
  },
  projects: {
    title: 'Proyectos propios',
    aside: 'Defino el producto, dirijo a agentes de IA que escriben el código y valido cada entrega.',
    labels: { problem: 'Reto', role: 'Mi papel', result: 'Resultado', visit: 'Visitar la web' },
    items: {
      kickoff: { name: 'Kickoff', category: 'App móvil de deporte', status: 'Preparando lanzamiento', headline: 'Organiza tu equipo, no tu chat de grupo', problem: 'El deporte amateur se organiza entre listas, hojas de cálculo y mensajes que se pierden.', role: 'Producto, diseño y desarrollo de principio a fin, para iOS y Android.', result: 'Cada grupo ve solo lo suyo, los datos se mantienen coherentes aunque varias personas editen a la vez y la app está en español e inglés.' },
      memento: { name: 'Memento-F-tbol', category: 'Predicción con datos', status: 'En mantenimiento', headline: 'Predice, y avisa de cuándo no conviene fiarse', problem: 'Ni los mejores modelos aciertan mucho más de la mitad de los resultados de fútbol.', role: 'Defino, pruebo y reviso la plataforma en ciclos cortos.', result: 'Cada predicción muestra su nivel de confianza y se contrasta con resultados reales. Las mejoras que no demuestran valor se descartan.' },
      financialAi: { name: 'Financial AI', category: 'Finanzas personales', status: 'En desarrollo', headline: 'Un panel privado para decidir sobre el dinero', problem: 'El dinero repartido entre bancos, bolsa y papeleo complica decidir.', role: 'Defino las reglas del producto y reviso cada fase.', result: 'Panel de solo lectura que nunca mueve dinero, avisa si un dato falta o está atrasado y solo muestra previsiones probadas con datos pasados.' },
    },
  },
  skills: {
    title: 'Competencias',
    aside: 'Herramientas de mi experiencia profesional y de mis proyectos.',
    groups: { automation: 'Automatización', quality: 'Calidad y gestión', code: 'Lenguajes', ai: 'RPA e IA' },
  },
  career: {
    title: 'Dónde puedo aportar',
    items: {
      qa: { level: 'Experiencia consolidada', title: 'QA Lead y automatización', body: 'Calidad desde la arquitectura, auditorías, análisis de riesgos y pruebas automatizadas, hoy con agentes de IA sobre Cypress y Playwright.' },
      ai: { level: 'Línea de crecimiento', title: 'Calidad de productos con IA', body: 'Evaluar experiencias con IA, definir criterios de calidad y convertir hallazgos en mejoras, a partir de los agentes de pruebas y de auditoría en los que trabajo y de mis proyectos.' },
    },
  },
  approach: {
    title: 'La calidad empieza antes del test',
    story: 'Empecé automatizando procesos con RPA y evolucioné hacia el aseguramiento de calidad y la automatización de pruebas. Fuera del trabajo impulso proyectos desde la idea: investigo, aprendo lo que necesito y avanzo por etapas.',
    items: {
      understand: { title: 'Entender antes de construir', body: 'Investigo el problema, el contexto y las opciones antes de elegir un camino técnico.' },
      quality: { title: 'Calidad desde el diseño', body: 'Conecto riesgos, criterios de aceptación y pruebas desde las primeras decisiones.' },
      judgement: { title: 'Criterio antes que herramientas', body: 'Contrasto cada propuesta, venga de una persona o de una IA, y valido las decisiones.' },
    },
  },
  education: {
    title: 'Formación e idiomas',
    items: {
      web: { title: 'Grado Superior en Desarrollo de Aplicaciones Web', detail: 'IES Mare Nostrum, Alicante, 2016 a 2018' },
      anthropic: { title: 'Formación oficial de Anthropic sobre IA', detail: 'En curso' },
      languages: { title: 'Idiomas', detail: 'Español nativo. Inglés básico, en mejora activa.' },
    },
  },
  contact: {
    title: '¿Hablamos de tu próximo reto de calidad?',
    intro: 'Cuéntame el puesto en el formulario o búscame en LinkedIn. Contesto lo antes posible.',
    fields: {
      name: { label: 'Tu nombre', placeholder: 'Nombre y apellidos' },
      email: { label: 'Tu email', placeholder: 'nombre@empresa.com' },
      company: { label: 'Empresa (opcional)', placeholder: 'Nombre de la empresa' },
      role: { label: 'Puesto', placeholder: 'Puesto que queréis cubrir' },
      description: { label: 'Descripción y requisitos', placeholder: 'Contexto, responsabilidades y requisitos' },
      website: { label: 'Sitio web' },
    },
    privacyLink: 'Privacidad y tratamiento de datos',
    privacyTitle: 'Tratamiento de tus datos',
    close: 'Cerrar',
    privacy: 'Usaré estos datos solo para responder a esta oportunidad. Se guardan en una base privada de Cloudflare D1 en la UE y me llegan por correo a través de Resend. La copia de la base de datos se elimina a los {retention} días (hasta una hora más) y las copias de recuperación de Cloudflare pueden durar {recovery} días adicionales. La copia del correo la conservo solo mientras sigamos en contacto. Puedes pedirme acceso, corrección o borrado por LinkedIn.',
    consent: 'Acepto que {name} use estos datos para responderme.',
    submit: 'Enviar',
    sending: 'Enviando',
    error: 'No se ha podido enviar. Inténtalo de nuevo o búscame en LinkedIn.',
    tooMany: 'Demasiados envíos seguidos. Espera un minuto y vuelve a probar.',
    sentTitle: 'Mensaje recibido',
    sentBody: 'Gracias por escribirme. Te contestaré lo antes posible.',
    again: 'Enviar otro mensaje',
  },
}

export type Content = typeof es
