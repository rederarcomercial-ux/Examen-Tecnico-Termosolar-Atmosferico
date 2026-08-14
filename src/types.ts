export type NivelBloom = 'Recordar' | 'Comprender' | 'Aplicar' | 'Analizar' | 'Evaluar';
export type Dificultad = 'Fácil' | 'Intermedio' | 'Avanzado';
export type NivelEducativo = 'Secundaria' | 'Terciario / Universitario' | 'Formación Docente' | 'Capacitación Profesional';
export type EstiloPregunta = 'Directas' | 'Casos de Estudio' | 'Enunciados Incompletos' | 'Mixto';
export type EnfoqueBloom = 'Equilibrado' | 'Básico (Recordar / Comprender)' | 'Superior (Aplicar / Analizar)';

export interface Question {
  id: string;
  pregunta: string;
  opciones: string[];
  respuestaCorrecta: number; // Index 0-based
  fuenteCita: string; // Exact text quote
  justificacion: string; // Pedagogical explanation for correct answer
  analisisDistractores: Record<number, string>; // Explanation for each incorrect option
  nivelBloom: NivelBloom;
  dificultad: Dificultad;
  puntos: number;
}

export interface ExamConfig {
  materia: string;
  institucion: string;
  profesor: string;
  nivelEducativo: NivelEducativo;
  cantidadPreguntas: number;
  opcionesPorPregunta: number; // 3, 4, 5
  enfoqueBloom: EnfoqueBloom;
  estiloPreguntas: EstiloPregunta;
  instruccionesAlumno: string;
}

export interface ExamData {
  id: string;
  titulo: string;
  textoFuente: string;
  config: ExamConfig;
  preguntas: Question[];
  fechaCreacion: string;
}

export interface SampleText {
  id: string;
  titulo: string;
  materia: string;
  nivel: string;
  descripcion: string;
  contenido: string;
}

export interface StudentAnswers {
  [questionId: string]: number; // option index selected
}

export interface ExamResult {
  score: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  totalQuestions: number;
  bloomBreakdown: Record<string, { correct: number; total: number }>;
  dificultadBreakdown: Record<string, { correct: number; total: number }>;
}
