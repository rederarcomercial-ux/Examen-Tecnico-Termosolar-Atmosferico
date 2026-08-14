import React, { useState } from 'react';
import { 
  BookOpen, Sparkles, AlertCircle, RefreshCw, Layers, Sliders, 
  HelpCircle, CheckCircle2, FileText, User, School, BookMarked, BrainCircuit, Sun, Zap
} from 'lucide-react';
import { ExamConfig, SampleText } from '../types';
import { SAMPLE_TEXTS } from '../data/sampleTexts';
import { TERMOTANQUES_QUESTIONS_PRESET, TERMOTANQUES_CONFIG_PRESET, TERMOTANQUES_SAMPLE_TEXT } from '../data/termotanquesExamPreset';

interface SourceAndConfigStepProps {
  textoFuente: string;
  setTextoFuente: (text: string) => void;
  config: ExamConfig;
  setConfig: React.Dispatch<React.SetStateAction<ExamConfig>>;
  onGenerate: () => void;
  onLoadDirectPreset: (questions: typeof TERMOTANQUES_QUESTIONS_PRESET, config: ExamConfig, titulo: string, texto: string) => void;
  isGenerating: boolean;
  errorMessage: string | null;
}

export const SourceAndConfigStep: React.FC<SourceAndConfigStepProps> = ({
  textoFuente,
  setTextoFuente,
  config,
  setConfig,
  onGenerate,
  onLoadDirectPreset,
  isGenerating,
  errorMessage,
}) => {
  const [selectedSampleId, setSelectedSampleId] = useState<string>('');

  const wordCount = textoFuente.trim() ? textoFuente.trim().split(/\s+/).length : 0;
  const charCount = textoFuente.length;
  const estimatedReadingMinutes = Math.ceil(wordCount / 200);

  const handleLoadSample = (sample: SampleText) => {
    setTextoFuente(sample.contenido);
    setSelectedSampleId(sample.id);
    setConfig(prev => ({
      ...prev,
      materia: sample.materia,
      nivelEducativo: sample.nivel.includes('Docente') ? 'Formación Docente' : 'Terciario / Universitario'
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-indigo-800/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 text-xs font-semibold px-3 py-1 rounded-full border border-indigo-500/30">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>Especialización en Evaluación y Profesorado</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Diseñá exámenes Multiple Choice rigurosos en minutos
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Ingresá o pegá el texto de estudio, apunte o bibliografía base. Nuestra IA pedagógica generará preguntas de opción múltiple <strong>estrictamente fundamentadas en tu texto</strong>, con citas textuales de verificación, análisis de distractores y clasificación según la Taxonomía de Bloom.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10 pointer-events-none">
          <BookOpen className="w-96 h-96 text-indigo-400" />
        </div>
      </div>

      {/* Featured Preset Banner: Examen de Termotanques Solares */}
      <div className="bg-amber-500/10 border-2 border-amber-400/80 rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-amber-500 text-white rounded-xl shadow-md">
            <Sun className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-800 uppercase tracking-wider bg-amber-200/80 px-2 py-0.5 rounded-md mb-1">
              <Zap className="w-3 h-3 fill-amber-700" /> Examen Oficial Precargado (CIC II 2026)
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Examen Técnico Final - Termotanques Solares Atmosféricos
            </h3>
            <p className="text-xs text-slate-600 mt-0.5 max-w-2xl">
              Cargar directamente las <strong>12 preguntas técnicas oficiales</strong> del examen de Termotanques Solares Atmosféricos (Tubos de vacío, efecto termosifón, límites de presión, ánodo de magnesio, choque térmico y montaje) con sus citas textuales y explicaciones completas.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onLoadDirectPreset(
            TERMOTANQUES_QUESTIONS_PRESET,
            TERMOTANQUES_CONFIG_PRESET,
            'Examen Técnico Final - Termotanques Solares Atmosféricos | CIC II 2026',
            TERMOTANQUES_SAMPLE_TEXT.contenido
          )}
          className="w-full md:w-auto px-5 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 flex-shrink-0 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Abrir Examen de Termotanques (12 Preguntas)</span>
        </button>
      </div>

      {/* Grid: Left = Text Source Input, Right = Pedagogical Config */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (7 cols): Source Text */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-600" />
                  Texto o Material de Estudio Base
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Toda respuesta y distractor se formulará estrictamente sobre esta información.
                </p>
              </div>

              {/* Text Stats */}
              <div className="flex items-center gap-3 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/60">
                <span><strong>{wordCount}</strong> palabras</span>
                <span>•</span>
                <span><strong>{charCount}</strong> caract.</span>
              </div>
            </div>

            {/* Quick Sample Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 block">
                ¿Querés probar rápido? Cargar un texto de ejemplo pedagógico:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SAMPLE_TEXTS.map(sample => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleLoadSample(sample)}
                    className={`px-2.5 py-2 rounded-xl text-xs text-left font-medium border transition-all flex flex-col justify-between space-y-1 ${
                      selectedSampleId === sample.id
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-900 ring-2 ring-indigo-200'
                        : 'bg-slate-50 hover:bg-slate-100/80 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="font-bold truncate">{sample.materia}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{sample.titulo}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Text Area */}
            <div className="relative">
              <textarea
                value={textoFuente}
                onChange={(e) => {
                  setTextoFuente(e.target.value);
                  setSelectedSampleId('');
                }}
                placeholder="Pegá o escribí aquí el texto académico, apunte de clase, capítulo de libro o resumen pedagógico sobre el cual armarás el examen..."
                className="w-full h-80 p-4 rounded-xl border border-slate-200 text-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-y font-sans leading-relaxed transition-all placeholder:text-slate-400"
              />
              {textoFuente.length > 0 && (
                <button
                  onClick={() => {
                    setTextoFuente('');
                    setSelectedSampleId('');
                  }}
                  className="absolute top-3 right-3 text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1 rounded-md font-medium transition-colors"
                >
                  Limpiar texto
                </button>
              )}
            </div>

            {/* Tips for quality */}
            <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-3.5 text-xs text-amber-900 flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Recomendación docente:</span> Cuanto más rico en datos, conceptos y relaciones conceptuales sea el texto, más variados e inteligentes serán los distractores generados por la IA.
              </div>
            </div>

          </div>
        </div>

        {/* Right Column (5 cols): Pedagogical Exam Settings */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 space-y-5">
            
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-indigo-600" />
                Parámetros del Examen
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Configuración didáctica alineada a estándares de profesorado.
              </p>
            </div>

            {/* Form Fields */}
            <div className="space-y-4 text-xs text-slate-700">
              
              {/* Materia / Cátedra */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <BookMarked className="w-3.5 h-3.5 text-indigo-600" />
                  Materia / Cátedra / Asignatura:
                </label>
                <input
                  type="text"
                  value={config.materia}
                  onChange={(e) => setConfig({ ...config, materia: e.target.value })}
                  placeholder="Ej: Pedagogía, Biología Celular, Historia I"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              {/* Institución / Profesor Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <School className="w-3.5 h-3.5 text-indigo-600" />
                    Institución:
                  </label>
                  <input
                    type="text"
                    value={config.institucion}
                    onChange={(e) => setConfig({ ...config, institucion: e.target.value })}
                    placeholder="Ej: IES N°1 / Univ. Nacional"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-800 text-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-800 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-indigo-600" />
                    Docente:
                  </label>
                  <input
                    type="text"
                    value={config.profesor}
                    onChange={(e) => setConfig({ ...config, profesor: e.target.value })}
                    placeholder="Ej: Prof. García"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-800 text-xs focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Nivel Educativo */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-800">
                  Nivel Educativo de los Alumnos:
                </label>
                <select
                  value={config.nivelEducativo}
                  onChange={(e) => setConfig({ ...config, nivelEducativo: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800 text-xs font-medium focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="Secundaria">Secundaria / Bachillerato</option>
                  <option value="Terciario / Universitario">Terciario / Universitario</option>
                  <option value="Formación Docente">Formación Docente / Profesorado</option>
                  <option value="Capacitación Profesional">Capacitación / Formación Continua</option>
                </select>
              </div>

              {/* Slider Cantidad Preguntas & Opciones */}
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span>Preguntas:</span>
                    <span className="text-indigo-600 font-bold">{config.cantidadPreguntas}</span>
                  </div>
                  <input
                    type="range"
                    min="3"
                    max="20"
                    value={config.cantidadPreguntas}
                    onChange={(e) => setConfig({ ...config, cantidadPreguntas: parseInt(e.target.value) })}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>3 min</span>
                    <span>20 máx</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-semibold">
                    <span>Opciones p/preg:</span>
                    <span className="text-indigo-600 font-bold">{config.opcionesPorPregunta}</span>
                  </div>
                  <div className="flex gap-1.5">
                    {[3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setConfig({ ...config, opcionesPorPregunta: num })}
                        className={`flex-1 py-1 rounded-md text-xs font-bold border transition-colors ${
                          config.opcionesPorPregunta === num
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enfoque Bloom */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-800">
                  Enfoque Taxonomía de Bloom:
                </label>
                <select
                  value={config.enfoqueBloom}
                  onChange={(e) => setConfig({ ...config, enfoqueBloom: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800 text-xs font-medium focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Equilibrado">Equilibrado (Reconocimiento, Comprensión y Análisis)</option>
                  <option value="Básico (Recordar / Comprender)">Básico (Definiciones, Citas y Retención)</option>
                  <option value="Superior (Aplicar / Analizar)">Superior (Casos prácticos, Deducción y Análisis)</option>
                </select>
              </div>

              {/* Estilo Preguntas */}
              <div className="space-y-1">
                <label className="font-semibold text-slate-800">
                  Estilo de Enunciados:
                </label>
                <select
                  value={config.estiloPreguntas}
                  onChange={(e) => setConfig({ ...config, estiloPreguntas: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-slate-800 text-xs font-medium focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Directas">Preguntas Directas e Inquisitivas</option>
                  <option value="Casos de Estudio">Casos de Estudio / Situaciones Problema</option>
                  <option value="Enunciados Incompletos">Enunciados a completar (Cloze style)</option>
                  <option value="Mixto">Combinación Variada (Recomendado)</option>
                </select>
              </div>

            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-start space-x-2">
                <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Action Button */}
            <button
              onClick={onGenerate}
              disabled={isGenerating || wordCount < 10}
              className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold text-white shadow-lg flex items-center justify-center space-x-2 transition-all ${
                isGenerating || wordCount < 10
                  ? 'bg-slate-400 cursor-not-allowed shadow-none'
                  : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] shadow-indigo-600/30'
              }`}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Generando Examen con IA Pedagógica...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generar Examen Multiple Choice</span>
                </>
              )}
            </button>

            {wordCount < 10 && (
              <p className="text-[11px] text-center text-slate-400">
                Por favor ingresá un texto de al menos 10 palabras para habilitar la generación.
              </p>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
