import React, { useState } from 'react';
import { Question, ExamConfig } from '../types';
import { 
  Printer, Copy, Download, Check, FileText, School, User, Calendar, Award, BookOpen 
} from 'lucide-react';

interface PrintAndExportViewProps {
  questions: Question[];
  config: ExamConfig;
  setConfig: React.Dispatch<React.SetStateAction<ExamConfig>>;
  titulo: string;
}

export const PrintAndExportView: React.FC<PrintAndExportViewProps> = ({
  questions,
  config,
  setConfig,
  titulo,
}) => {
  const [viewType, setViewType] = useState<'student' | 'teacher'>('student');
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(label);
    setTimeout(() => setCopiedType(null), 2000);
  };

  // Generate Markdown
  const generateMarkdown = () => {
    let md = `# ${config.institucion || 'Examen de Evaluación'}\n`;
    md += `**Materia:** ${config.materia}\n`;
    md += `**Profesor:** ${config.profesor}\n`;
    md += `**Fecha:** __________________   **Alumno:** ________________________\n\n`;
    md += `*Instrucciones:* ${config.instruccionesAlumno || 'Lea atentamente cada consigna y marque una sola opción correcta.'}\n\n`;
    md += `---\n\n`;

    questions.forEach((q, idx) => {
      md += `### ${idx + 1}. ${q.pregunta}\n`;
      q.opciones.forEach((opt, optIdx) => {
        const letter = String.fromCharCode(65 + optIdx);
        md += `- [ ] **${letter})** ${opt}\n`;
      });
      if (viewType === 'teacher') {
        md += `\n*Respuesta Correcta:* **${String.fromCharCode(65 + q.respuestaCorrecta)}**\n`;
        md += `*Cita Textual:* "${q.fuenteCita}"\n`;
        md += `*Justificación:* ${q.justificacion}\n`;
      }
      md += `\n`;
    });

    return md;
  };

  // Download JSON
  const downloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ titulo, config, preguntas: questions }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Examen_${config.materia || 'MultipleChoice'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Print Controls Bar - Hidden on print */}
      <div className="print:hidden bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Vista de Impresión y Exportación</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Ajustá el encabezado institucional y seleccioná el formato para imprimir o copiar.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / Guardar en PDF</span>
            </button>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold w-full sm:w-auto">
            <button
              onClick={() => setViewType('student')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg transition-colors ${
                viewType === 'student' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hoja de Examen (Sin Respuestas)
            </button>
            <button
              onClick={() => setViewType('teacher')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg transition-colors ${
                viewType === 'teacher' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Clave Docente (Con Solucionario y Citas)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => copyToClipboard(generateMarkdown(), 'markdown')}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
            >
              {copiedType === 'markdown' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedType === 'markdown' ? '¡Copiado!' : 'Copiar Markdown'}</span>
            </button>

            <button
              onClick={downloadJSON}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar JSON</span>
            </button>
          </div>
        </div>

        {/* Institutional Settings Accordion */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-3 text-xs text-slate-700">
          <span className="font-bold text-slate-800 block">Personalizar Encabezado del Examen Impreso:</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={config.institucion}
              onChange={(e) => setConfig({ ...config, institucion: e.target.value })}
              placeholder="Nombre de la Institución / Universidad"
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
            />
            <input
              type="text"
              value={config.materia}
              onChange={(e) => setConfig({ ...config, materia: e.target.value })}
              placeholder="Asignatura / Cátedra"
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
            />
            <input
              type="text"
              value={config.profesor}
              onChange={(e) => setConfig({ ...config, profesor: e.target.value })}
              placeholder="Docente / Titular"
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
            />
          </div>
          <input
            type="text"
            value={config.instruccionesAlumno}
            onChange={(e) => setConfig({ ...config, instruccionesAlumno: e.target.value })}
            placeholder="Instrucciones para el alumno (ej: Lea atentamente y marque una sola opción)."
            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
          />
        </div>
      </div>

      {/* PAPER SHEET FOR PRINTING */}
      <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-xl border border-slate-200 print:shadow-none print:border-none print:p-0 text-slate-900 font-sans space-y-8">
        
        {/* Printable Institutional Header */}
        <div className="border-b-2 border-slate-900 pb-6 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-slate-900">
                {config.institucion || 'EVALUACIÓN DE OPCIÓN MÚLTIPLE'}
              </h1>
              <p className="text-sm font-bold text-slate-700 mt-1">
                Asignatura / Cátedra: {config.materia || '____________________'}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Docente: {config.profesor || '____________________'}
              </p>
            </div>

            <div className="text-right text-xs space-y-1">
              <div className="border border-slate-400 p-2 text-center w-32 font-bold">
                CALIFICACIÓN
                <div className="h-6"></div>
              </div>
            </div>
          </div>

          {/* Student details bar */}
          <div className="grid grid-cols-2 gap-4 text-xs font-semibold pt-2 border-t border-slate-200">
            <div><strong>Alumno/a:</strong> ___________________________________</div>
            <div><strong>Fecha:</strong> ____ / ____ / ________</div>
          </div>

          {/* Instructions */}
          <div className="bg-slate-50 p-3 rounded border border-slate-200 text-xs text-slate-800 italic">
            <strong>Instrucciones:</strong> {config.instruccionesAlumno || 'Lea atentamente cada una de las consignas y marque la única opción correcta. Cada respuesta correcta suma puntos para la nota final.'}
          </div>
        </div>

        {/* Teacher Key Banner if teacher view */}
        {viewType === 'teacher' && (
          <div className="print:hidden bg-indigo-50 border border-indigo-200 text-indigo-950 p-3 rounded-xl text-xs font-bold flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-600" />
            <span>MODO CLAVE DE RESPUESTAS DOCENTE ACTIVADO: Mostrando solucionario, citas del texto base y fundamento pedagógico.</span>
          </div>
        )}

        {/* Questions Printable List */}
        <div className="space-y-6">
          {questions.map((q, idx) => (
            <div key={q.id} className="space-y-2.5 break-inside-avoid">
              
              <div className="flex items-start gap-2">
                <span className="font-extrabold text-sm text-slate-900">{idx + 1}.</span>
                <h3 className="font-bold text-sm text-slate-900 leading-snug">
                  {q.pregunta}
                </h3>
              </div>

              {/* Options */}
              <div className="pl-6 space-y-1.5 text-xs">
                {q.opciones.map((opt, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  const isCorrect = q.respuestaCorrecta === optIdx;

                  return (
                    <div
                      key={optIdx}
                      className={`flex items-start space-x-2 p-1 rounded ${
                        viewType === 'teacher' && isCorrect ? 'bg-emerald-100 font-bold text-emerald-950 border border-emerald-300' : 'text-slate-800'
                      }`}
                    >
                      <span className="w-4 h-4 border border-slate-400 rounded-sm flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                        {letter}
                      </span>
                      <span>{opt}</span>
                      {viewType === 'teacher' && isCorrect && (
                        <span className="ml-auto text-[10px] text-emerald-800 font-bold">[CORRECTA]</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Teacher Rationale & Quote */}
              {viewType === 'teacher' && (
                <div className="ml-6 mt-2 p-3 bg-slate-50 border-l-2 border-indigo-600 rounded text-xs space-y-1">
                  <p className="font-serif italic text-slate-800">
                    <strong>Respaldo en Texto:</strong> "{q.fuenteCita}"
                  </p>
                  <p className="text-slate-700">
                    <strong>Justificación:</strong> {q.justificacion}
                  </p>
                </div>
              )}

            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-slate-300 text-center text-[10px] text-slate-500 flex justify-between items-center">
          <span>EvaluadorDocente AI - Cátedra {config.materia || ''}</span>
          <span>Página 1</span>
        </div>

      </div>

    </div>
  );
};
