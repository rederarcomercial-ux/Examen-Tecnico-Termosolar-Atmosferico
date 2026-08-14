import React from 'react';
import { GraduationCap, FileText, CheckSquare, Edit3, Printer, Sparkles, BookOpen } from 'lucide-react';

interface HeaderProps {
  activeTab: 'config' | 'editor' | 'student' | 'print';
  setActiveTab: (tab: 'config' | 'editor' | 'student' | 'print') => void;
  hasQuestions: boolean;
  questionCount: number;
  materia: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  hasQuestions,
  questionCount,
  materia
}) => {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between py-3 gap-3">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-inner">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white">EvaluadorDocente AI</h1>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800/60">
                  Multiple Choice
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {materia ? `Materia: ${materia}` : 'Generador pedagógico basado exclusivamente en texto de estudio'}
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 overflow-x-auto">
            <button
              onClick={() => setActiveTab('config')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === 'config'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>1. Texto y Configuración</span>
            </button>

            <button
              onClick={() => hasQuestions && setActiveTab('editor')}
              disabled={!hasQuestions}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === 'editor'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : hasQuestions
                  ? 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  : 'text-slate-500 cursor-not-allowed opacity-60'
              }`}
            >
              <Edit3 className="w-4 h-4" />
              <span>2. Editor Docente</span>
              {hasQuestions && (
                <span className="ml-1 bg-slate-700 text-indigo-300 text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                  {questionCount}
                </span>
              )}
            </button>

            <button
              onClick={() => hasQuestions && setActiveTab('student')}
              disabled={!hasQuestions}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === 'student'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : hasQuestions
                  ? 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  : 'text-slate-500 cursor-not-allowed opacity-60'
              }`}
            >
              <CheckSquare className="w-4 h-4" />
              <span>3. Simulador Alumno</span>
            </button>

            <button
              onClick={() => hasQuestions && setActiveTab('print')}
              disabled={!hasQuestions}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                activeTab === 'print'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : hasQuestions
                  ? 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  : 'text-slate-500 cursor-not-allowed opacity-60'
              }`}
            >
              <Printer className="w-4 h-4" />
              <span>4. Imprimir / Exportar</span>
            </button>
          </nav>

        </div>
      </div>
    </header>
  );
};
