export const SITE = {
  name: 'Hospital para Todos',
  url: 'https://hospitalparatodos.com',
  logo: '/uploads/2023/06/hospital-para-todos.webp',
  favicon: '/uploads/2022/08/favicon-150x150.png',
  defaultOgImage: '/uploads/2023/06/hospital-para-todos.webp',
  whatsappNumber: '573123209605',
  phones: [
    { label: '302 216 7280', href: 'tel:+573022167280' },
    { label: '312 320 9605', href: 'tel:+573123209605' },
    { label: '302 203 6120', href: 'tel:+573022036120' },
    { label: '301 647 6111', href: 'tel:+573016476111' },
  ],
  emails: ['gerente@protegerips.com', 'mercadeo@protegerips.com'],
  facebook: 'https://www.facebook.com/hospitalparatodos.granada',
  socials: [
    {
      id: 'facebook',
      name: 'Facebook',
      href: 'https://www.facebook.com/hospitalparatodos.granada',
      color: '#1877F2',
    },
  ],
  locations: [
    {
      city: 'Acacías - Meta',
      address: 'CL 14 N 33 28, Acacías - Meta',
      mapsUrl: 'https://maps.app.goo.gl/oQ3Pi67YDX4ymRvQ7',
    },
    {
      city: 'Granada - Meta',
      address: 'Cra. 13 #14-27, Granada - Meta',
      mapsUrl: 'https://maps.app.goo.gl/RWtKkBtU1jt4cW5a7',
    },
    {
      city: 'Villavicencio - Meta',
      address: 'Calle 26 C No. 37-38, Villavicencio - Meta',
      mapsUrl: 'https://maps.app.goo.gl/JaFR8vGbpZS8aA9y5',
    },
    {
      city: 'Río Negro - Bogotá',
      address: 'Cl. 93 #57-25, Río Negro - Bogotá',
      mapsUrl: 'https://maps.app.goo.gl/zro6T9pnEG3BBiyr8',
    },
    {
      city: 'Puente Aranda - Bogotá',
      address: 'Avenida Carrera 60 #17 25, Puente Aranda - Bogotá',
      mapsUrl: 'https://maps.app.goo.gl/JY5FGxscMagv8Guk9',
    },
  ],
};

export function whatsappUrl(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_GROUPS = {
  serviciosMedicos: [
    { label: 'Medicina General', href: '/medicina-general/' },
    { label: 'Medicina Interna', href: '/medicina-interna/' },
    { label: 'Especialización en Medicina Interna', href: '/especializacion-en-medicina-interna/' },
    { label: 'Médico Internista y sus Funciones', href: '/medico-internista-y-sus-funciones/' },
    { label: 'Laboratorio Clínico', href: '/laboratorio-clinico/' },
    { label: 'Optometría', href: '/optometria/' },
    { label: 'Visiometría', href: '/visiometria/' },
    { label: 'Audiometría', href: '/audiometria/' },
    { label: 'Espirometría', href: '/espirometria/' },
    { label: 'Fonoaudiología', href: '/fonoaudiologia/' },
    { label: 'Rehabilitación Integral', href: '/rehabilitacion-integral/' },
    { label: 'Prueba de Paternidad (ADN)', href: '/prueba-de-paternidad-adn/' },
  ],
  saludOcupacional: [
    { label: 'Exámenes Médicos Ocupacionales', href: '/examenes-medicos-ocupacionales/' },
    { label: 'Trabajo en Alturas', href: '/trabajo-en-alturas/' },
    { label: 'Manipulación de Alimentos', href: '/manipulacion-de-alimentos/' },
    { label: 'Fisioterapia Ocupacional', href: '/fisioterapia-ocupacional/' },
    { label: 'Psicología Organizacional', href: '/psicologia-organizacional/' },
    { label: 'CRC Ocupacional', href: '/crc-ocupacional/' },
    { label: 'Plan de Seguridad Vial', href: '/seguridad-vial/' },
    { label: 'Licencia de Conducir', href: '/licencia-de-conducir/' },
    { label: 'Tenencia y Porte de Armas', href: '/tenencia-y-porte-de-armas/' },
    { label: 'Vacunación Empresarial', href: '/vacunacion-empresarial/' },
    { label: 'Distribución de Vacunas', href: '/distribuccion-de-vacunas/' },
  ],
  brigadas: [
    { label: 'Catálogo de Brigadas', href: '/brigadas/' },
    { label: 'Brigadas de Salud', href: '/brigadas-de-salud/' },
    { label: 'Brigadas Extramural', href: '/brigadas-extramural/' },
    { label: 'Brigada en Pediatría', href: '/brigadas/brigada-de-salud-en-pediatria/' },
    { label: 'Brigada Cardiovascular', href: '/brigadas/brigada-de-salud-para-enfermedades-cardiovasculares/' },
    { label: 'Brigada en Urología', href: '/brigadas/brigada-de-salud-en-urologia/' },
    { label: 'Brigada en Otorrinolaringología', href: '/brigadas/brigada-de-salud-en-otorrinolaringologia/' },
    { label: 'Brigada Visual y Auditiva', href: '/brigadas/brigada-de-salud-visual-y-auditiva/' },
    { label: 'Brigada Ocupacional y Vacunación', href: '/brigadas/brigada-de-salud-ocupacional-y-vacunacion/' },
  ],
};
