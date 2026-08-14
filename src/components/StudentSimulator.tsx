import React, { useState, useEffect } from 'react';
import { Question, StudentAnswers, ExamResult, ExamConfig } from '../types';
import { 
  CheckCircle2, XCircle, Clock, Award, BarChart3, HelpCircle, 
  RotateCcw, BookOpen, Quote, ChevronRight, ChevronLeft, Send, CheckSquare 
} from 'lucide-react';

interface StudentSimulatorProps {
  questions: Question[];
  config: ExamConfig;
}

export const StudentSimulator: React.FC<StudentSimulatorProps> = ({ questions, config }) => {
  const [answers, setAnswers] = useState<StudentAnswers>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [mode, setMode] = useState<'instant' | 'exam'>('exam');
  
  // Timer state
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isTimerRunning && !isSubmitted) {
      timer = setInterval(() => {
        setSecondsElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, isSubmitted]);

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questions.length;

  // Calculate diagnostic result
  const calculateResult = (): ExamResult => {
    let correctCount = 0;
    const bloomBreakdown: Record<string, { correct: number; total: number }> = {};
    const dificultadBreakdown: Record<string, { correct: number; total: number }> = {};

    questions.forEach(q => {
      const selected = answers[q.id];
      const isCorrect = selected === q.respuestaCorrecta;

      if (isCorrect) correctCount++;

      // Bloom
      if (!bloomBreakdown[q.nivelBloom]) bloomBreakdown[q.nivelBloom] = { correct: 0, total: 0 };
      bloomBreakdown[q.nivelBloom].total++;
      if (isCorrect) bloomBreakdown[q.nivelBloom].correct++;

      // Dificultad
      if (!dificultadBreakdown[q.dificultad]) dificultadBreakdown[q.dificultad] = { correct: 0, total: 0 };
      dificultadBreakdown[q.dificultad].total++;
      if (isCorrect) dificultadBreakdown[q.dificultad].correct++;
    });

    const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const maxScore = totalQuestions * 10;
    const score = Math.round((correctCount / totalQuestions) * 10 * 10) / 10;

    return {
      score,
      maxScore: 10,
      percentage,
      correctCount,
      totalQuestions,
      bloomBreakdown,
      dificultadBreakdown
    };
  };

  const handleSubmit = () => {
    if (answeredCount < totalQuestions) {
      if (!confirm(`Aún no has respondido todas las preguntas (${answeredCount} de ${totalQuestions}). ¿Deseas entregar de todos modos?`)) {
        return;
      }
    }
    setIsSubmitted(true);
    setIsTimerRunning(false);
  };

  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
    setSecondsElapsed(0);
    setIsTimerRunning(true);
  };

  const result = isSubmitted ? calculateResult() : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Simulator Control Header */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Simulador de Examen interactivo</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {config.materia ? `Asignatura: ${config.materia}` : 'Simulación de evaluación para alumnos'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Timer */}
            <div className="flex items-center space-x-2 bg-slate-900 text-white px-3.5 py-1.5 rounded-xl font-mono text-sm font-bold shadow-inner">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>{formatTimer(secondsElapsed)}</span>
            </div>

            {/* Mode toggle */}
            {!isSubmitted && (
              <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                <button
                  onClick={() => setMode('exam')}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    mode === 'exam' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Modo Examen
                </button>
                <button
                  onClick={() => setMode('instant')}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    mode === 'instant' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Práctica Inmediata
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>Progreso de respuestas: {answeredCount} / {totalQuestions}</span>
            <span>{Math.round((answeredCount / totalQuestions) * 100)}% completado</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Submitted Result Diagnostic Panel */}
      {isSubmitted && result && (
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-indigo-800/50 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-800/60 pb-6">
            <div>
              <span className="text-xs font-bold tracking-wider text-indigo-300 uppercase">
                Resultado Diagnosticado del Examen
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                Calificación: {result.score} / 10
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Respondiste correctamente <strong>{result.correctCount}</strong> de <strong>{result.totalQuestions}</strong> preguntas ({result.percentage}%).
              </p>
            </div>

            <div className="text-right">
              <div className={`inline-block px-4 py-2 rounded-xl text-sm font-extrabold border ${
                result.score >= 7
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : result.score >= 4
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
              }`}>
                {result.score >= 7 ? '¡Aprobado con Excelente Desempeño!' : result.score >= 4 ? 'Aprobado - Requiere Repaso' : 'No Aprobado - Reforzar Lectura'}
              </div>
            </div>
          </div>

          {/* Breakdown by Bloom Level */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-300">
              Rendimiento por Nivel Cognitivo (Taxonomía de Bloom):
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {Object.entries(result.bloomBreakdown).map(([level, data]) => {
                const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                return (
                  <div key={level} className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/80 text-center space-y-1">
                    <span className="text-[11px] text-slate-400 font-semibold block">{level}</span>
                    <span className="text-lg font-bold text-white block">{pct}%</span>
                    <span className="text-[10px] text-slate-400">{data.correct}/{data.total} aciertos</span>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleReset}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reintentar Examen</span>
          </button>
        </div>
      )}

      {/* Questions Item List */}
      <div className="space-y-6">
        {questions.map((q, idx) => {
          const selectedOption = answers[q.id];
          const hasAnswered = selectedOption !== undefined;
          const isCorrect = selectedOption === q.respuestaCorrecta;
          const showImmediateFeedback = (mode === 'instant' && hasAnswered) || isSubmitted;

          return (
            <div
              key={q.id}
              className={`bg-white rounded-2xl p-6 shadow-sm border transition-all ${
                showImmediateFeedback
                  ? isCorrect
                    ? 'border-emerald-300 bg-emerald-50/20'
                    : 'border-rose-300 bg-rose-50/20'
                  : 'border-slate-200'
              }`}
            >
              <div className="space-y-4">
                
                {/* Question Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 leading-snug">
                        {q.pregunta}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          Nivel: {q.nivelBloom}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          {q.dificultad}
                        </span>
                      </div>
                    </div>
                  </div>

                  {showImmediateFeedback && (
                    <div className="flex-shrink-0">
                      {isCorrect ? (
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border border-emerald-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Correcta
                        </span>
                      ) : (
                        <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 border border-rose-200">
                          <XCircle className="w-4 h-4 text-rose-600" /> Incorrecta
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Options List */}
                <div className="space-y-2 pt-2">
                  {q.opciones.map((opt, optIdx) => {
                    const optionLetter = String.fromCharCode(65 + optIdx);
                    const isSelected = selectedOption === optIdx;
                    const isOptionCorrect = optIdx === q.respuestaCorrecta;

                    let optStyle = "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100";

                    if (showImmediateFeedback) {
                      if (isOptionCorrect) {
                        optStyle = "bg-emerald-100 border-emerald-400 text-emerald-950 font-bold ring-2 ring-emerald-200";
                      } else if (isSelected && !isOptionCorrect) {
                        optStyle = "bg-rose-100 border-rose-300 text-rose-950 line-through opacity-90";
                      } else {
                        optStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
                      }
                    } else if (isSelected) {
                      optStyle = "bg-indigo-50 border-indigo-500 text-indigo-950 font-bold ring-2 ring-indigo-200";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isSubmitted || (mode === 'instant' && hasAnswered)}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start space-x-3 ${optStyle}`}
                      >
                        <span className={`w-5 h-5 rounded font-bold text-xs flex items-center justify-center flex-shrink-0 ${
                          isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {optionLetter}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Immediate or Post-Submit Feedback Box */}
                {showImmediateFeedback && (
                  <div className="mt-4 pt-4 border-t border-slate-200/80 space-y-3 bg-slate-50/80 p-4 rounded-xl border border-slate-200 text-xs">
                    
                    {/* Citation */}
                    <div className="space-y-1">
                      <span className="font-bold text-indigo-950 flex items-center gap-1.5">
                        <Quote className="w-3.5 h-3.5 text-indigo-600" />
                        Verificación Textual en el Texto Fuente:
                      </span>
                      <p className="font-serif italic text-slate-800 bg-white p-2.5 rounded-lg border border-slate-200 leading-relaxed">
                        "{q.fuenteCita}"
                      </p>
                    </div>

                    {/* Justification */}
                    <div className="space-y-1">
                      <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                        Fundamento Pedagógico:
                      </span>
                      <p className="text-slate-700 leading-relaxed">
                        {q.justificacion}
                      </p>
                    </div>

                  </div>
                )}

              </div>
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!isSubmitted && (
        <div className="sticky bottom-6 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-slate-200 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-600">
            Respondiste <strong className="text-slate-900">{answeredCount}</strong> de <strong className="text-slate-900">{totalQuestions}</strong> preguntas.
          </div>

          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all active:scale-95"
          >
            <Send className="w-4 h-4" />
            <span>Entregar Examen y Ver Diagnóstico</span>
          </button>
        </div>
      )}

    </div>
  );
};
