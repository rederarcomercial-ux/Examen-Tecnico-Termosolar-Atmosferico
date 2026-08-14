import React, { useState } from 'react';
import { 
  Question, NivelBloom, Dificultad, ExamConfig 
} from '../types';
import { 
  CheckCircle2, AlertCircle, Sparkles, Trash2, ArrowUp, ArrowDown, 
  Plus, Edit2, Check, BookOpen, Quote, HelpCircle, Layers, ShieldCheck, RefreshCw 
} from 'lucide-react';

interface QuestionEditorProps {
  questions: Question[];
  setQuestions: React.Dispatch<React.SetStateAction<Question[]>>;
  config: ExamConfig;
  setConfig: React.Dispatch<React.SetStateAction<ExamConfig>>;
  textoFuente: string;
  onRegenerateSingleQuestion: (question: Question, prompt: string) => Promise<void>;
  isRegeneratingId: string | null;
}

export const QuestionEditor: React.FC<QuestionEditorProps> = ({
  questions,
  setQuestions,
  config,
  setConfig,
  textoFuente,
  onRegenerateSingleQuestion,
  isRegeneratingId,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeRegenerateModalId, setActiveRegenerateModalId] = useState<string | null>(null);
  const [regeneratePrompt, setRegeneratePrompt] = useState<string>('');

  // Handle field edits
  const handleUpdateQuestion = (id: string, updatedFields: Partial<Question>) => {
    setQuestions(prev => prev.map(q => q.id === id ? { ...q, ...updatedFields } : q));
  };

  const handleUpdateOption = (qId: string, optIdx: number, value: string) => {
    setQuestions(prev => prev.map(q => {
      if (q.id !== qId) return q;
      const newOpts = [...q.opciones];
      newOpts[optIdx] = value;
      return { ...q, opciones: newOpts };
    }));
  };

  const handleUpdateDistractorExplanation = (qId: string, optIdx: number, value: string) => {
    setQuestions(prev => prev.map(q => {
      if (q.id !== qId) return q;
      const newMap = { ...q.analisisDistractores, [optIdx]: value };
      return { ...q, analisisDistractores: newMap };
    }));
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= questions.length) return;
    const newQuestions = [...questions];
    const temp = newQuestions[index];
    newQuestions[index] = newQuestions[targetIndex];
    newQuestions[targetIndex] = temp;
    setQuestions(newQuestions);
  };

  const handleDelete = (id: string) => {
    if (questions.length <= 1) {
      alert("El examen debe tener al menos una pregunta.");
      return;
    }
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleAddManualQuestion = () => {
    const newQ: Question = {
      id: `q-manual-${Date.now()}`,
      pregunta: "Nueva pregunta ingresada manualmente...",
      opciones: ["Opción A", "Opción B", "Opción C", "Opción D"],
      respuestaCorrecta: 0,
      fuenteCita: "Fragmento del texto de respaldo...",
      justificacion: "Justificación de por qué la opción A es la correcta.",
      analisisDistractores: {
        1: "Opción B es incorrecta porque...",
        2: "Opción C es incorrecta porque...",
        3: "Opción D es incorrecta porque..."
      },
      nivelBloom: "Comprender",
      dificultad: "Intermedio",
      puntos: 10
    };
    setQuestions(prev => [...prev, newQ]);
    setEditingId(newQ.id);
  };

  // Bloom counts
  const bloomCounts = questions.reduce((acc, q) => {
    acc[q.nivelBloom] = (acc[q.nivelBloom] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Audit & Info Bar */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Editor Docente de Preguntas</h2>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Fundamentado en Texto Base
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Revisá, edita, cambia el orden o ajustá con IA cualquier pregunta del examen antes de imprimir o publicar.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAddManualQuestion}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Agregar Pregunta Manual</span>
            </button>
          </div>
        </div>

        {/* Bloom Distribution Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-slate-600">Distribución de Nivel (Taxonomía de Bloom):</span>
          {Object.entries(bloomCounts).map(([level, count]) => {
            const numCount = Number(count);
            return (
              <span
                key={level}
                className="bg-indigo-50 border border-indigo-200 text-indigo-900 px-2.5 py-1 rounded-lg font-medium"
              >
                {level}: <strong>{numCount}</strong> ({Math.round((numCount / questions.length) * 100)}%)
              </span>
            );
          })}
        </div>
      </div>

      {/* Question Cards List */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
          const isEditing = editingId === q.id;
          const isRegenerating = isRegeneratingId === q.id;

          return (
            <div
              key={q.id}
              className={`bg-white rounded-2xl shadow-sm border transition-all ${
                isEditing
                  ? 'border-indigo-500 ring-2 ring-indigo-100 shadow-md'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Card Header */}
              <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/60 rounded-t-2xl flex flex-wrap items-center justify-between gap-3">
                
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                    {idx + 1}
                  </span>

                  {/* Badges for Bloom & Dificultad */}
                  <span className="bg-slate-200 text-slate-800 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                    Bloom: {q.nivelBloom}
                  </span>
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                    q.dificultad === 'Fácil'
                      ? 'bg-emerald-100 text-emerald-800'
                      : q.dificultad === 'Avanzado'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    Dificultad: {q.dificultad}
                  </span>
                </div>

                {/* Question Actions */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleMove(idx, 'up')}
                    disabled={idx === 0}
                    title="Mover arriba"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 disabled:opacity-30 transition-colors"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleMove(idx, 'down')}
                    disabled={idx === questions.length - 1}
                    title="Mover abajo"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 disabled:opacity-30 transition-colors"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => setActiveRegenerateModalId(q.id)}
                    className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg border border-indigo-200 flex items-center gap-1 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Ajustar con IA</span>
                  </button>

                  <button
                    onClick={() => setEditingId(isEditing ? null : q.id)}
                    className={`px-2.5 py-1.5 text-xs font-bold rounded-lg border transition-colors flex items-center gap-1 ${
                      isEditing
                        ? 'bg-slate-800 text-white border-slate-800'
                        : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
                    }`}
                  >
                    {isEditing ? <Check className="w-3.5 h-3.5" /> : <Edit2 className="w-3.5 h-3.5" />}
                    <span>{isEditing ? 'Listo' : 'Editar'}</span>
                  </button>

                  <button
                    onClick={() => handleDelete(q.id)}
                    title="Eliminar pregunta"
                    className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 space-y-5">
                
                {/* Question Statement */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 block uppercase tracking-wider">
                    Enunciado de la Pregunta:
                  </label>
                  {isEditing ? (
                    <textarea
                      value={q.pregunta}
                      onChange={(e) => handleUpdateQuestion(q.id, { pregunta: e.target.value })}
                      className="w-full p-3 border border-indigo-300 rounded-xl text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500"
                      rows={2}
                    />
                  ) : (
                    <p className="text-base font-bold text-slate-900 leading-snug">
                      {q.pregunta}
                    </p>
                  )}
                </div>

                {/* Options List */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold text-slate-600 block uppercase tracking-wider">
                    Opciones de Respuesta (Marcá el botón radial para indicar la opción correcta):
                  </label>
                  
                  <div className="space-y-2">
                    {q.opciones.map((opt, optIdx) => {
                      const isCorrect = q.respuestaCorrecta === optIdx;
                      const optionLetter = String.fromCharCode(65 + optIdx); // A, B, C, D

                      return (
                        <div
                          key={optIdx}
                          className={`p-3 rounded-xl border flex items-start space-x-3 transition-all ${
                            isCorrect
                              ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                              : 'bg-slate-50/80 border-slate-200 text-slate-800'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`correct-${q.id}`}
                            checked={isCorrect}
                            onChange={() => handleUpdateQuestion(q.id, { respuestaCorrecta: optIdx })}
                            className="mt-1 w-4 h-4 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                          />

                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className={`w-5 h-5 rounded font-bold text-xs flex items-center justify-center ${
                                isCorrect ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                              }`}>
                                {optionLetter}
                              </span>

                              {isEditing ? (
                                <input
                                  type="text"
                                  value={opt}
                                  onChange={(e) => handleUpdateOption(q.id, optIdx, e.target.value)}
                                  className="w-full p-1.5 text-xs font-medium border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 bg-white"
                                />
                              ) : (
                                <span className={`text-sm font-medium ${isCorrect ? 'font-bold text-emerald-950' : 'text-slate-800'}`}>
                                  {opt}
                                </span>
                              )}

                              {isCorrect && (
                                <span className="ml-auto text-[11px] bg-emerald-200 text-emerald-900 font-bold px-2 py-0.5 rounded">
                                  Respuesta Correcta
                                </span>
                              )}
                            </div>

                            {/* Distractor Explanation */}
                            {!isCorrect && (
                              <div className="text-[11px] text-slate-500 pl-7 pt-1">
                                {isEditing ? (
                                  <input
                                    type="text"
                                    value={q.analisisDistractores[optIdx] || ''}
                                    onChange={(e) => handleUpdateDistractorExplanation(q.id, optIdx, e.target.value)}
                                    placeholder="Explicación de por qué este distractor es incorrecto..."
                                    className="w-full p-1 text-[11px] border border-slate-200 rounded bg-white text-slate-600"
                                  />
                                ) : (
                                  <p className="italic">
                                    <strong className="not-italic text-slate-600">Por qué es distractor:</strong> {q.analisisDistractores[optIdx] || 'Distractor plausible del texto.'}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Text Citation & Rationale Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  
                  {/* Quote from source text */}
                  <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-3.5 space-y-1 text-xs">
                    <span className="font-bold text-indigo-950 flex items-center gap-1.5">
                      <Quote className="w-3.5 h-3.5 text-indigo-600" />
                      Cita Textual del Texto Fuente:
                    </span>
                    {isEditing ? (
                      <textarea
                        value={q.fuenteCita}
                        onChange={(e) => handleUpdateQuestion(q.id, { fuenteCita: e.target.value })}
                        className="w-full p-2 border border-indigo-200 rounded-lg text-xs bg-white text-indigo-950 font-serif"
                        rows={2}
                      />
                    ) : (
                      <p className="font-serif italic text-indigo-900 text-xs leading-relaxed">
                        "{q.fuenteCita || 'Fragmento verificado del texto.'}"
                      </p>
                    )}
                  </div>

                  {/* Justification for teacher */}
                  <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl p-3.5 space-y-1 text-xs">
                    <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                      Justificación Pedagógica Cátedra:
                    </span>
                    {isEditing ? (
                      <textarea
                        value={q.justificacion}
                        onChange={(e) => handleUpdateQuestion(q.id, { justificacion: e.target.value })}
                        className="w-full p-2 border border-emerald-200 rounded-lg text-xs bg-white text-emerald-950 font-sans"
                        rows={2}
                      />
                    ) : (
                      <p className="text-emerald-900 text-xs leading-relaxed">
                        {q.justificacion}
                      </p>
                    )}
                  </div>

                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Single Question Fine-tuning with IA */}
      {activeRegenerateModalId && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600" />
                Ajustar Pregunta con IA Pedagógica
              </h3>
              <button
                onClick={() => setActiveRegenerateModalId(null)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Escribí cómo querés que la IA reformule o ajuste esta pregunta específica manteniendo el texto fuente:
            </p>

            <div className="space-y-2">
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <button
                  onClick={() => setRegeneratePrompt("Hacer la pregunta más desafiante enfocada en análisis o caso de estudio.")}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded-md"
                >
                  + Hacerla más desafiante
                </button>
                <button
                  onClick={() => setRegeneratePrompt("Simplificar enunciados y distractores para nivel secundario.")}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded-md"
                >
                  + Simplificar lenguaje
                </button>
                <button
                  onClick={() => setRegeneratePrompt("Convertir el enunciado en un caso práctico o situación problema.")}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded-md"
                >
                  + Formato caso práctico
                </button>
              </div>

              <textarea
                value={regeneratePrompt}
                onChange={(e) => setRegeneratePrompt(e.target.value)}
                placeholder="Ej: Modifica los distractores para que evalúen la diferencia entre..."
                className="w-full p-3 border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-indigo-500"
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setActiveRegenerateModalId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                onClick={async () => {
                  const targetQ = questions.find(q => q.id === activeRegenerateModalId);
                  if (targetQ) {
                    const prompt = regeneratePrompt;
                    setActiveRegenerateModalId(null);
                    setRegeneratePrompt('');
                    await onRegenerateSingleQuestion(targetQ, prompt);
                  }
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Regenerar con IA</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
