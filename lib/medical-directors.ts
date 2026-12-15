import type { LocationSlug } from './booking-catalog';

export interface MedicalDirector {
  id: string;
  name: string;
  image: string;
  locations: LocationSlug[];
  role: { en: string; es: string };
  paragraphs: { en: readonly string[]; es: readonly string[] };
}

export const medicalDirectors: MedicalDirector[] = [
  {
    id: 'dr-nazih-haddad',
    name: 'Dr. Nazih Haddad, MD',
    image: '/directors/dr-nazih-haddad.webp',
    locations: ['irvine', 'tustin'],
    role: {
      en: 'Medical Director | Tustin & Irvine, California',
      es: 'Director Médico | Tustin e Irvine, California',
    },
    paragraphs: {
      en: [
        'Dr. Nazih Haddad is an experienced physician and surgeon with over 50 years of medical experience, specializing in otolaryngology, head and neck surgery, and cosmetic surgery.',
        'His extensive knowledge of facial anatomy and surgical aesthetics brings valuable expertise to La Belle Medspa.',
        'As Medical Director, he provides medical oversight and clinical guidance, supporting our commitment to patient safety, facial rejuvenation, and natural-looking aesthetic results.',
      ],
      es: [
        'El Dr. Nazih Haddad es un experimentado médico y cirujano con más de 50 años de trayectoria médica, especializado en otorrinolaringología, cirugía de cabeza y cuello y cirugía estética.',
        'Su amplio conocimiento de la anatomía facial y la estética quirúrgica aporta una valiosa experiencia a La Belle Medspa.',
        'Como Director Médico, brinda supervisión médica y guía clínica, respaldando nuestro compromiso con la seguridad del paciente, el rejuvenecimiento facial y resultados estéticos naturales.',
      ],
    },
  },
  {
    id: 'andre-plaut',
    name: 'Andre Plaut, NP',
    image: '/directors/andre-plaut.webp',
    locations: ['henderson'],
    role: {
      en: 'Medical Director | Lake Las Vegas, Nevada',
      es: 'Director Médico | Lake Las Vegas, Nevada',
    },
    paragraphs: {
      en: [
        'Andre Plaut is a Nurse Practitioner who provides clinical leadership and medical oversight at La Belle Peau.',
        'His role focuses on personalized patient care, aesthetic medicine, treatment protocols, and maintaining high standards of clinical safety.',
        'Working closely with our aesthetic team, he supports individualized treatment plans designed to enhance natural beauty, promote skin rejuvenation, and help our patients feel confident.',
      ],
      es: [
        'Andre Plaut es un Nurse Practitioner que brinda liderazgo clínico y supervisión médica en La Belle Peau.',
        'Su rol se enfoca en el cuidado personalizado del paciente, medicina estética, protocolos de tratamiento y mantener altos estándares de seguridad clínica.',
        'Trabajando de cerca con nuestro equipo estético, apoya planes de tratamiento individualizados diseñados para realzar la belleza natural, promover el rejuvenecimiento de la piel y ayudar a nuestros pacientes a sentirse seguros.',
      ],
    },
  },
];

export const philosophyCopy = {
  en: {
    title: 'Our Philosophy',
    p1: 'At La Belle Medspa & La Belle Peau, our medical and aesthetic professionals work together with one shared vision: helping our patients look refreshed, feel confident, and age beautifully.',
    p2: 'We believe in personalized treatments, medical excellence, facial harmony, and elegant, natural-looking results.',
    tagline: 'Enhance your beauty. Restore your confidence. Age gracefully.',
  },
  es: {
    title: 'Nuestra Filosofía',
    p1: 'En La Belle Medspa y La Belle Peau, nuestros profesionales médicos y estéticos trabajan juntos con una visión compartida: ayudar a nuestros pacientes a lucir renovados, sentirse seguros y envejecer con belleza.',
    p2: 'Creemos en tratamientos personalizados, excelencia médica, armonía facial y resultados elegantes y naturales.',
    tagline: 'Realza tu belleza. Restaura tu confianza. Envejece con elegancia.',
  },
} as const;

export function getDirectorForLocation(locationSlug: string): MedicalDirector | undefined {
  return medicalDirectors.find((d) =>
    d.locations.includes(locationSlug as LocationSlug)
  );
}
