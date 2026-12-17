export interface ServiceLinkItem {
  slug: string;
  href: string;
  title: string;
  shortDesc: string;
  cluster: 'ocupacional' | 'diagnostico' | 'medicina' | 'comunidad';
  keywords: string[];
}

export const SERVICE_DIRECTORY: ServiceLinkItem[] = [
  // Silo: Salud Ocupacional
  {
    slug: 'examenes-medicos-ocupacionales',
    href: '/examenes-medicos-ocupacionales/',
    title: 'Exámenes Médicos Ocupacionales',
    shortDesc: 'Evaluaciones de ingreso, periódicas y de egreso para empresas en el Meta.',
    cluster: 'ocupacional',
    keywords: ['exámenes médicos ocupacionales', 'examenes medicos ocupacionales', 'salud ocupacional', 'medicina laboral'],
  },
  {
    slug: 'trabajo-en-alturas',
    href: '/trabajo-en-alturas/',
    title: 'Trabajo en Alturas',
    shortDesc: 'Certificación médica ocupacional para labores en alturas.',
    cluster: 'ocupacional',
    keywords: ['trabajo en alturas'],
  },
  {
    slug: 'manipulacion-de-alimentos',
    href: '/manipulacion-de-alimentos/',
    title: 'Manipulación de Alimentos',
    shortDesc: 'Exámenes y certificado médico para manipuladores de alimentos.',
    cluster: 'ocupacional',
    keywords: ['manipulación de alimentos', 'manipulacion de alimentos'],
  },
  {
    slug: 'fisioterapia-ocupacional',
    href: '/fisioterapia-ocupacional/',
    title: 'Fisioterapia Ocupacional',
    shortDesc: 'Prevención y manejo de lesiones osteomusculares en el entorno laboral.',
    cluster: 'ocupacional',
    keywords: ['fisioterapia ocupacional'],
  },
  {
    slug: 'psicologia-organizacional',
    href: '/psicologia-organizacional/',
    title: 'Psicología Organizacional',
    shortDesc: 'Evaluación psicosocial, clima laboral y pruebas psicotécnicas.',
    cluster: 'ocupacional',
    keywords: ['psicología organizacional', 'psicologia organizacional'],
  },
  {
    slug: 'crc-ocupacional',
    href: '/crc-ocupacional/',
    title: 'CRC Ocupacional',
    shortDesc: 'Evaluaciones integrales de aptitud física, mental y de coordinación.',
    cluster: 'ocupacional',
    keywords: ['crc ocupacional'],
  },
  {
    slug: 'seguridad-vial',
    href: '/seguridad-vial/',
    title: 'Plan de Seguridad Vial',
    shortDesc: 'Apoyo médico y psicosensométrico para planes estratégicos de seguridad vial.',
    cluster: 'ocupacional',
    keywords: ['seguridad vial', 'plan de seguridad vial', 'plan estratégico de seguridad vial'],
  },
  {
    slug: 'licencia-de-conducir',
    href: '/licencia-de-conducir/',
    title: 'Licencia de Conducir',
    shortDesc: 'Exámenes médicos requeridos para expedición o renovación de licencia.',
    cluster: 'ocupacional',
    keywords: ['licencia de conducir'],
  },
  {
    slug: 'tenencia-y-porte-de-armas',
    href: '/tenencia-y-porte-de-armas/',
    title: 'Tenencia y Porte de Armas',
    shortDesc: 'Certificación de aptitud psicofísica para tenencia y porte de armas.',
    cluster: 'ocupacional',
    keywords: ['tenencia y porte de armas', 'porte de armas'],
  },
  {
    slug: 'vacunacion-empresarial',
    href: '/vacunacion-empresarial/',
    title: 'Vacunación Empresarial',
    shortDesc: 'Esquemas de inmunización preventiva para equipos de trabajo.',
    cluster: 'ocupacional',
    keywords: ['vacunación empresarial', 'vacunacion empresarial'],
  },
  {
    slug: 'distribuccion-de-vacunas',
    href: '/distribuccion-de-vacunas/',
    title: 'Distribución de Vacunas',
    shortDesc: 'Suministro y cadena de frío garantizada para biológicos y vacunas.',
    cluster: 'ocupacional',
    keywords: ['distribución de vacunas', 'distribuccion de vacunas'],
  },

  // Silo: Diagnóstico Clínico
  {
    slug: 'laboratorio-clinico',
    href: '/laboratorio-clinico/',
    title: 'Laboratorio Clínico',
    shortDesc: 'Cuadro hemático, uroanálisis, citología, perfil lipídico y pruebas especializadas.',
    cluster: 'diagnostico',
    keywords: ['laboratorio clínico', 'laboratorio clinico', 'exámenes de laboratorio'],
  },
  {
    slug: 'prueba-de-paternidad-adn',
    href: '/prueba-de-paternidad-adn/',
    title: 'Prueba de Paternidad (ADN)',
    shortDesc: 'Análisis genéticos confidenciales y de alta precisión.',
    cluster: 'diagnostico',
    keywords: ['prueba de paternidad', 'pruebas de paternidad', 'pruebas de adn', 'prueba de adn'],
  },
  {
    slug: 'optometria',
    href: '/optometria/',
    title: 'Optometría',
    shortDesc: 'Valoración visual integral y diagnóstico de defectos refractivos.',
    cluster: 'diagnostico',
    keywords: ['optometría', 'optometria'],
  },
  {
    slug: 'visiometria',
    href: '/visiometria/',
    title: 'Visiometría',
    shortDesc: 'Tamizaje visual ocupacional para detectar alteraciones a tiempo.',
    cluster: 'diagnostico',
    keywords: ['visiometría', 'visiometria'],
  },
  {
    slug: 'audiometria',
    href: '/audiometria/',
    title: 'Audiometría',
    shortDesc: 'Evaluación de la capacidad auditiva clínica y ocupacional.',
    cluster: 'diagnostico',
    keywords: ['audiometría', 'audiometria'],
  },
  {
    slug: 'espirometria',
    href: '/espirometria/',
    title: 'Espirometría',
    shortDesc: 'Pruebas de función pulmonar para diagnóstico respiratorio y laboral.',
    cluster: 'diagnostico',
    keywords: ['espirometría', 'espirometria'],
  },
  {
    slug: 'fonoaudiologia',
    href: '/fonoaudiologia/',
    title: 'Fonoaudiología',
    shortDesc: 'Atención especializada en audición, voz, habla y lenguaje.',
    cluster: 'diagnostico',
    keywords: ['fonoaudiología', 'fonoaudiologia'],
  },

  // Silo: Medicina y Especialidades
  {
    slug: 'medicina-general',
    href: '/medicina-general/',
    title: 'Medicina General',
    shortDesc: 'Consultas médicas generales, prevención y control de enfermedades.',
    cluster: 'medicina',
    keywords: ['medicina general'],
  },
  {
    slug: 'medicina-interna',
    href: '/medicina-interna/',
    title: 'Medicina Interna',
    shortDesc: 'Atención especializada para diagnóstico y manejo de enfermedades del adulto.',
    cluster: 'medicina',
    keywords: ['medicina interna'],
  },
  {
    slug: 'especializacion-en-medicina-interna',
    href: '/especializacion-en-medicina-interna/',
    title: 'Especialización en Medicina Interna',
    shortDesc: 'Conoce el alcance clínico de la especialización en medicina interna.',
    cluster: 'medicina',
    keywords: ['especialización en medicina interna', 'especializacion en medicina interna'],
  },
  {
    slug: 'medico-internista-y-sus-funciones',
    href: '/medico-internista-y-sus-funciones/',
    title: 'Médico Internista y sus Funciones',
    shortDesc: 'Cuándo consultar a un médico internista y qué enfermedades trata.',
    cluster: 'medicina',
    keywords: ['médico internista', 'medico internista'],
  },
  {
    slug: 'rehabilitacion-integral',
    href: '/rehabilitacion-integral/',
    title: 'Rehabilitación Integral',
    shortDesc: 'Programas terapéuticos para recuperar movilidad y calidad de vida.',
    cluster: 'medicina',
    keywords: ['rehabilitación integral', 'rehabilitacion integral'],
  },

  // Silo: Comunidad y Brigadas
  {
    slug: 'brigadas-de-salud',
    href: '/brigadas-de-salud/',
    title: 'Brigadas de Salud',
    shortDesc: 'Jornadas médicas empresariales y comunitarias en todo el Meta.',
    cluster: 'comunidad',
    keywords: ['brigadas de salud', 'brigada de salud'],
  },
  {
    slug: 'brigadas-extramural',
    href: '/brigadas-extramural/',
    title: 'Brigadas Extramurales',
    shortDesc: 'Llevamos nuestro equipo médico directamente a tu empresa o municipio.',
    cluster: 'comunidad',
    keywords: ['brigada extramural', 'brigadas extramural', 'brigadas extramurales'],
  },
  {
    slug: 'nosotros',
    href: '/nosotros/',
    title: 'Nosotros',
    shortDesc: 'Conoce nuestra trayectoria, sedes y equipo humano en el Meta.',
    cluster: 'comunidad',
    keywords: [],
  },
  {
    slug: 'citas',
    href: '/citas/',
    title: 'Agendar Cita',
    shortDesc: 'Programa tu consulta o examen médico en Granada, Villavicencio o Acacías.',
    cluster: 'comunidad',
    keywords: [],
  },
  {
    slug: 'cotizacion',
    href: '/cotizacion/',
    title: 'Cotización Empresarial',
    shortDesc: 'Solicita tarifas corporativas para exámenes ocupacionales y brigadas.',
    cluster: 'comunidad',
    keywords: [],
  },
  {
    slug: 'tramites-y-consultas',
    href: '/tramites-y-consultas/',
    title: 'Trámites y Consultas',
    shortDesc: 'Orientación rápida sobre resultados, certificados y trámites médicos.',
    cluster: 'comunidad',
    keywords: [],
  },
];

const PILLAR_BY_CLUSTER: Record<ServiceLinkItem['cluster'], string> = {
  ocupacional: 'examenes-medicos-ocupacionales',
  diagnostico: 'laboratorio-clinico',
  medicina: 'medicina-interna',
  comunidad: 'brigadas-de-salud',
};

/**
 * Returns 6 thematically related pages for a given slug:
 * prioritizes same-cluster pillar & siblings, then adds 1-2 cross-silo pillars.
 */
export function getRelatedServices(currentSlug: string, limit = 6): ServiceLinkItem[] {
  const current = SERVICE_DIRECTORY.find((s) => s.slug === currentSlug);
  const cluster = current?.cluster ?? 'medicina';

  const sameCluster = SERVICE_DIRECTORY.filter(
    (s) => s.cluster === cluster && s.slug !== currentSlug
  );

  // Put the cluster pillar first if not already current
  const pillarSlug = PILLAR_BY_CLUSTER[cluster];
  sameCluster.sort((a, b) => {
    if (a.slug === pillarSlug) return -1;
    if (b.slug === pillarSlug) return 1;
    return 0;
  });

  // Cross-cluster pillars for topical breadth
  const crossPillars = Object.values(PILLAR_BY_CLUSTER)
    .filter((slug) => slug !== currentSlug && slug !== pillarSlug)
    .map((slug) => SERVICE_DIRECTORY.find((s) => s.slug === slug))
    .filter((s): s is ServiceLinkItem => Boolean(s));

  const combined = [...sameCluster.slice(0, Math.max(limit - 2, 4)), ...crossPillars];
  const unique: ServiceLinkItem[] = [];
  const seen = new Set<string>();
  for (const item of combined) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      unique.push(item);
    }
    if (unique.length >= limit) break;
  }
  return unique;
}

function escapeRegExp(str: string) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Safely injects contextual internal links into <p> and <li> blocks of migrated HTML.
 * - Never links to the current page
 * - Links each target URL at most once
 * - Never modifies headings, existing <a> tags, or HTML attributes
 * - Caps total auto-injected links to maxLinks (default 6)
 */
export function injectContextualLinks(html: string, currentPath: string, maxLinks = 6): string {
  if (!html) return html;

  // Build candidate rules sorted by keyword length descending (longest match first)
  const rules: Array<{ keyword: string; href: string; title: string; regex: RegExp }> = [];
  for (const item of SERVICE_DIRECTORY) {
    if (item.href === currentPath) continue;
    for (const kw of item.keywords) {
      rules.push({
        keyword: kw,
        href: item.href,
        title: item.title,
        regex: new RegExp(`(?<![\\p{L}\\p{N}])(${escapeRegExp(kw)})(?![\\p{L}\\p{N}])`, 'iu'),
      });
    }
  }
  rules.sort((a, b) => b.keyword.length - a.keyword.length);

  const linkedHrefs = new Set<string>();
  let totalInjected = 0;

  // Only process inside <p>...</p> and <li>...</li>
  return html.replace(/<(p|li)(\s[^>]*)?>([\s\S]*?)<\/\1>/gi, (fullMatch, tag, attrs = '', inner) => {
    if (totalInjected >= maxLinks) return fullMatch;

    // Split inner HTML into tags/existing anchors vs plain text segments
    const tokens = inner.split(/(<a\b[^>]*>[\s\S]*?<\/a>|<[^>]+>)/gi);

    for (let i = 0; i < tokens.length; i++) {
      if (totalInjected >= maxLinks) break;
      const seg = tokens[i];
      // Skip HTML tags and existing <a>...</a> blocks
      if (!seg || seg.startsWith('<')) continue;

      let updated = seg;
      for (const rule of rules) {
        if (totalInjected >= maxLinks) break;
        if (linkedHrefs.has(rule.href)) continue;
        if (rule.regex.test(updated)) {
          updated = updated.replace(
            rule.regex,
            `<a href="${rule.href}" title="${rule.title}">$1</a>`
          );
          linkedHrefs.add(rule.href);
          totalInjected++;
          // Break after 1 link per text segment to keep paragraphs natural
          break;
        }
      }
      tokens[i] = updated;
    }

    return `<${tag}${attrs}>${tokens.join('')}</${tag}>`;
  });
}
