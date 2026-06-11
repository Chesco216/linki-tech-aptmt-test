

export interface Doctor {
  name: string
  specialty: string
  experience: number
  tags: string[]
  schedules: string[]
}

export const medicalSpecialties: string[] = [
  "Cardiologia",
  "Dermatologia",
  "Neurologia",
  "Pediatria",
  "Ortopedia",
  "Oftalmologia",
  "Psiquiatria",
  "Oncologia",
  "Gastroenterologia",
  "Endocrinologia"
];

export const doctors: Doctor[] = [
  {
    name: "Dr. Miguel Vargas",
    specialty: "Cardiologia",
    experience: 15,
    tags: ["Enfermedades Cardiacas", "Hipertensión", "Prevención Cardiovascular"],
    schedules: ["08:00", "09:00", "10:00", "14:00", "15:00"]
  },
  {
    name: "Dra. Sofia Rojas",
    specialty: "Cardiologia",
    experience: 8,
    tags: ["Ecocardiografia", "Arritmias"],
    schedules: ["09:00", "11:00", "13:00", "16:00"]
  },

  {
    name: "Dra. Valeria Mendoza",
    specialty: "Dermatologia",
    experience: 12,
    tags: ["Acné", "Eccema", "Cáncer de Piel"],
    schedules: ["08:30", "10:30", "14:30", "16:30"]
  },

  {
    name: "Dr. Alejandro Flores",
    specialty: "Neurologia",
    experience: 18,
    tags: ["Epilepsia", "Accidente Cerebrovascular", "Cefaleas"],
    schedules: ["08:00", "10:00", "13:00", "15:00"]
  },
  {
    name: "Dra. Camila Pérez",
    specialty: "Neurologia",
    experience: 7,
    tags: ["Esclerosis Múltiple", "Trastornos Neurológicos"],
    schedules: ["09:00", "11:00", "14:00", "17:00"]
  },
  {
    name: "Dr. Diego Salazar",
    specialty: "Neurologia",
    experience: 10,
    tags: ["Migrañas", "Trastornos del Sueño"],
    schedules: ["08:30", "12:00", "15:30"]
  },

  {
    name: "Dra. Natalia Quispe",
    specialty: "Pediatria",
    experience: 9,
    tags: ["Desarrollo Infantil", "Vacunación", "Nutrición"],
    schedules: ["08:00", "09:30", "11:00", "14:00"]
  },
  {
    name: "Dr. Gabriel Choque",
    specialty: "Pediatria",
    experience: 14,
    tags: ["Salud Adolescente", "Asma Infantil"],
    schedules: ["10:00", "12:00", "15:00", "17:00"]
  },

  {
    name: "Dr. Javier Fernández",
    specialty: "Ortopedia",
    experience: 20,
    tags: ["Reemplazo Articular", "Lesiones Deportivas", "Fracturas"],
    schedules: ["08:00", "10:00", "14:00", "16:00"]
  },
  {
    name: "Dra. Andrea Molina",
    specialty: "Ortopedia",
    experience: 11,
    tags: ["Columna Vertebral", "Artroscopia"],
    schedules: ["09:00", "11:30", "15:00"]
  },

  {
    name: "Dr. Ricardo Aguilar",
    specialty: "Oftalmologia",
    experience: 13,
    tags: ["Cataratas", "Glaucoma", "Corrección Visual"],
    schedules: ["08:00", "09:00", "11:00", "13:00", "16:00"]
  },

  {
    name: "Dra. Daniela Suárez",
    specialty: "Psiquiatria",
    experience: 16,
    tags: ["Ansiedad", "Depresión", "Terapia Cognitivo-Conductual"],
    schedules: ["09:00", "11:00", "14:00", "16:00"]
  },
  {
    name: "Dr. Martin Gutiérrez",
    specialty: "Psiquiatria",
    experience: 6,
    tags: ["TDAH", "Manejo del Estrés"],
    schedules: ["10:00", "12:00", "15:00"]
  },

  {
    name: "Dra. Gabriela Herrera",
    specialty: "Oncologia",
    experience: 17,
    tags: ["Cáncer de Mama", "Quimioterapia", "Inmunoterapia"],
    schedules: ["08:00", "10:00", "13:00", "15:00"]
  },
  {
    name: "Dr. Fernando Ortiz",
    specialty: "Oncologia",
    experience: 9,
    tags: ["Cáncer de Pulmón", "Investigación Clinica"],
    schedules: ["09:00", "11:00", "14:00", "16:00"]
  },

  {
    name: "Dra. Paula Ramirez",
    specialty: "Gastroenterologia",
    experience: 14,
    tags: ["Sindrome de Intestino Irritable", "Endoscopia", "Enfermedades Hepáticas"],
    schedules: ["08:30", "10:30", "13:30", "15:30"]
  },
  {
    name: "Dr. Luis Méndez",
    specialty: "Gastroenterologia",
    experience: 5,
    tags: ["Reflujo Gastroesofágico", "Salud Digestiva"],
    schedules: ["09:00", "12:00", "16:00"]
  },

  {
    name: "Dra. Isabella Flores",
    specialty: "Endocrinologia",
    experience: 12,
    tags: ["Diabetes", "Trastornos Tiroideos", "Salud Hormonal"],
    schedules: ["08:00", "10:00", "14:00", "17:00"]
  },
  {
    name: "Dr. Sebastián Rocha",
    specialty: "Endocrinologia",
    experience: 7,
    tags: ["Metabolismo", "Osteoporosis"],
    schedules: ["09:00", "11:00", "15:00"]
  },
  {
    name: "Dra. Valentina Cruz",
    specialty: "Endocrinologia",
    experience: 10,
    tags: ["Trastornos Hipofisarios", "Manejo de la Obesidad"],
    schedules: ["08:30", "12:00", "16:30"]
  }
];
