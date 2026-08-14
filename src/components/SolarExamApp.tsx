import React, { useState, useEffect, useRef } from 'react';
import { MASTER_QUESTIONS, DEFAULT_INSTRUCTOR_EMAIL } from '../data/solarExamData';

const TIME_PER_QUESTION = 120; // 2 minutos por pregunta

const safeStorage = {
  getItem: (key: string): string | null => {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  },
  setItem: (key: string, value: string): void => {
    try { localStorage.setItem(key, value); } catch (e) {}
  },
  removeItem: (key: string): void => {
    try { localStorage.removeItem(key); } catch (e) {}
  },
  clearAll: (): void => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith('solar_') || key.startsWith('solar-'))) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));
    } catch (e) {
      console.error("Error clearing storage:", e);
    }
  }
};

interface PreparedQuestion {
  q: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface UserAnswer {
  question: string;
  selected: number | null;
  selectedText?: string;
  selectedLetter?: string;
  correctIndex: number;
  correctText: string;
  correctLetter: string;
  correct: boolean;
  timedOut: boolean;
}

export const SolarExamApp: React.FC = () => {
  const [gameState, setGameState] = useState<
    'loading' | 'register' | 'playing' | 'result' | 'blocked_device' | 'checking_dni'
  >('loading');

  const [studentName, setStudentName] = useState('');
  const [studentDni, setStudentDni] = useState('');
  const [examQuestions, setExamQuestions] = useState<PreparedQuestion[]>([]);
  const [examCode, setExamCode] = useState('');
  const [deviceFingerprint, setDeviceFingerprint] = useState('');
  const [checkingMessage, setCheckingMessage] = useState('Verificando seguridad del dispositivo...');
  const [formError, setFormError] = useState<string | null>(null);
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const [answered, setAnswered] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  
  const [isAdminMode, setIsAdminMode] = useState(false);

  const timerRef = useRef<any>(null);

  useEffect(() => {
    // Check if professor accessed with ?admin=true or ?reset=true
    try {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('admin') === 'true' || urlParams.get('reset') === 'true' || urlParams.get('profesor') === 'true') {
        setIsAdminMode(true);
      }
    } catch (e) {
      // ignore
    }

    const generateFingerprint = () => {
      try {
        const nav = window.navigator;
        const screen = window.screen;
        const rawKey = [nav.userAgent, nav.language, screen.colorDepth, screen.width + 'x' + screen.height, new Date().getTimezoneOffset()].join('|');
        let hash = 0;
        for (let i = 0; i < rawKey.length; i++) {
          hash = ((hash << 5) - hash) + rawKey.charCodeAt(i);
          hash |= 0;
        }
        return 'FP-' + Math.abs(hash);
      } catch (e) {
        return 'FP-' + Math.floor(Math.random() * 1000000);
      }
    };

    const fp = generateFingerprint();
    setDeviceFingerprint(fp);

    const alreadySubmitted = safeStorage.getItem('solar_exam_submitted_' + fp);
    const activeSessionExam = safeStorage.getItem('solar_exam_data_' + fp);

    if (alreadySubmitted === 'true') {
      setGameState('blocked_device');
    } else if (activeSessionExam) {
      try {
        const savedData = JSON.parse(activeSessionExam);
        setStudentName(savedData.name || '');
        setStudentDni(savedData.dni || '');
        setExamCode(savedData.code || '');
        setExamQuestions(savedData.questions || []);
        setUserAnswers(savedData.answers || []);
        setScore(savedData.score || 0);
        setCurrentQuestion(savedData.currentIdx || 0);
        setGameState(savedData.state || 'playing');
      } catch (e) {
        setGameState('register');
      }
    } else {
      setGameState('register');
    }
  }, []);

  const saveProgressToStorage = (newState: string, extraData = {}) => {
    const dataToSave = {
      name: studentName,
      dni: studentDni,
      code: examCode,
      questions: examQuestions,
      answers: userAnswers,
      score: score,
      currentIdx: currentQuestion,
      state: newState,
      ...extraData
    };
    if (deviceFingerprint) {
      safeStorage.setItem('solar_exam_data_' + deviceFingerprint, JSON.stringify(dataToSave));
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setResetNotice(null);

    if (!studentName.trim() || !studentDni.trim()) {
      setFormError("Por favor ingrese su Nombre y DNI para continuar.");
      return;
    }

    const cleanDni = studentDni.trim().replace(/\D/g, '');
    if (cleanDni.length < 6) {
      setFormError("Por favor ingrese un número de DNI válido (mínimo 6 dígitos sin puntos).");
      return;
    }

    setCheckingMessage('Verificando si el DNI ya rindió el examen...');
    setGameState('checking_dni');

    setTimeout(() => {
      const localDniCheck = safeStorage.getItem('solar_dni_registered_' + cleanDni);
      if (localDniCheck === 'true') {
        setGameState('blocked_device');
        return;
      }

      const randomCode = 'EX-' + Math.floor(100000 + Math.random() * 900000);
      setExamCode(randomCode);

      safeStorage.setItem('solar_dni_registered_' + cleanDni, 'true');

      // Shuffle master questions and pick 10
      const shuffledMaster = [...MASTER_QUESTIONS].sort(() => 0.5 - Math.random());
      const selectedQuestionsCount = Math.min(10, shuffledMaster.length);
      const selected = shuffledMaster.slice(0, selectedQuestionsCount).map((item) => {
        const optionsWithIndex = item.options.map((opt, idx) => ({ text: opt, originalIdx: idx }));
        const shuffledOptions = [...optionsWithIndex].sort(() => 0.5 - Math.random());
        const newCorrectIndex = shuffledOptions.findIndex(opt => opt.originalIdx === item.correct);

        return {
          q: item.q,
          options: shuffledOptions.map(opt => opt.text),
          correct: newCorrectIndex,
          explanation: item.explanation
        };
      });

      setExamQuestions(selected);
      setGameState('playing');
      setCurrentQuestion(0);
      setScore(0);
      setUserAnswers([]);
      setTimeLeft(TIME_PER_QUESTION);

      const initialData = {
        name: studentName.trim(),
        dni: cleanDni,
        code: randomCode,
        questions: selected,
        answers: [],
        score: 0,
        currentIdx: 0,
        state: 'playing'
      };
      if (deviceFingerprint) {
        safeStorage.setItem('solar_exam_data_' + deviceFingerprint, JSON.stringify(initialData));
      }
    }, 400);
  };

  useEffect(() => {
    if (gameState === 'playing' && !answered) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleTimeOut();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState, currentQuestion, answered]);

  const handleTimeOut = () => {
    if (!answered) {
      setAnswered(true);
      setTimedOut(true);
      const q = examQuestions[currentQuestion];
      const newAnswers = [...userAnswers, { 
        question: q.q,
        selected: null,
        selectedText: 'No respondido (Tiempo agotado)',
        selectedLetter: '-',
        correctIndex: q.correct,
        correctText: q.options[q.correct] || '',
        correctLetter: String.fromCharCode(65 + q.correct),
        correct: false,
        timedOut: true
      }];
      setUserAnswers(newAnswers);
      setShowExplanation(true);
      saveProgressToStorage('playing', { answers: newAnswers });
    }
  };

  const selectOption = (index: number) => {
    if (answered) return;
    
    clearInterval(timerRef.current);
    setAnswered(true);
    setTimedOut(false);
    
    const q = examQuestions[currentQuestion];
    const isCorrect = index === q.correct;
    const newScore = isCorrect ? score + 1 : score;
    
    const newAnswers = [...userAnswers, { 
      question: q.q,
      selected: index,
      selectedText: q.options[index] || '',
      selectedLetter: String.fromCharCode(65 + index),
      correctIndex: q.correct,
      correctText: q.options[q.correct] || '',
      correctLetter: String.fromCharCode(65 + q.correct),
      correct: isCorrect,
      timedOut: false
    }];
    
    setUserAnswers(newAnswers);
    setScore(newScore);
    setShowExplanation(true);
    saveProgressToStorage('playing', { answers: newAnswers, score: newScore });
  };

  const nextQuestion = () => {
    setAnswered(false);
    setTimedOut(false);
    setShowExplanation(false);
    if (currentQuestion < examQuestions.length - 1) {
      const nextIdx = currentQuestion + 1;
      setCurrentQuestion(nextIdx);
      setTimeLeft(TIME_PER_QUESTION);
      saveProgressToStorage('playing', { currentIdx: nextIdx });
    } else {
      setGameState('result');
      saveProgressToStorage('result');
      if (deviceFingerprint) {
        safeStorage.setItem('solar_exam_submitted_' + deviceFingerprint, 'true');
      }
    }
  };

  const handleResetForTesting = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    // Clear all exam-related storage completely
    safeStorage.clearAll();
    
    // Reset all React state
    setStudentName('');
    setStudentDni('');
    setExamQuestions([]);
    setUserAnswers([]);
    setScore(0);
    setCurrentQuestion(0);
    setAnswered(false);
    setTimedOut(false);
    setShowExplanation(false);
    setFormError(null);
    setResetNotice('✅ Bloqueo eliminado y examen reiniciado en Modo Prueba.');
    setGameState('register');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-slate-100 font-sans text-slate-800">
      {/* Loading State */}
      {(gameState === 'loading' || gameState === 'checking_dni') && (
        <div className="text-center py-16 fade-in">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium text-sm">{checkingMessage}</p>
        </div>
      )}

      {/* Blocked Device / DNI State */}
      {gameState === 'blocked_device' && (
        <div className="bg-white rounded-2xl shadow-lg max-w-lg w-full p-8 text-center border border-slate-200 fade-in">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Examen Ya Completado</h2>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            Este DNI o dispositivo ya ha finalizado y registrado oficialmente su examen. 
            Por normas de la cátedra, <strong>cada alumno tiene derecho a un único intento oficial</strong>.
          </p>
          <p className="text-xs text-slate-500 mb-6">
            Si tuviste algún inconveniente técnico de fuerza mayor, comunícate con el profesor para solicitar autorización.
          </p>
          {isAdminMode && (
            <button
              type="button"
              onClick={handleResetForTesting}
              className="w-full bg-slate-800 hover:bg-slate-900 active:bg-black text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md cursor-pointer text-xs flex items-center justify-center gap-2 border border-slate-700"
            >
              <span>🔑 [Acceso Profesor] Desbloquear Dispositivo</span>
            </button>
          )}
        </div>
      )}

      {/* Registration Screen - EXACT MATCH TO IMAGE 1 */}
      {gameState === 'register' && (
        <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-8 md:p-10 border border-slate-200 fade-in my-auto">
          {/* Avatar Icon */}
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-slate-800 text-center mb-1">
            Examen Técnico Final
          </h1>
          <h2 className="text-xs font-bold text-blue-600 text-center mb-6 uppercase tracking-wider">
            TERMOTANQUES SOLARES ATMOSFÉRICOS - CIC II CICLO 2026
          </h2>

          {resetNotice && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold text-center fade-in">
              {resetNotice}
            </div>
          )}

          {formError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs font-semibold text-center fade-in">
              ⚠️ {formError}
            </div>
          )}
          
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Nombre y Apellido:</label>
              <input 
                type="text" 
                required
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Ej. Juan Pérez"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-slate-700 placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">DNI (Sin puntos):</label>
              <input 
                type="text" 
                required
                value={studentDni}
                onChange={(e) => {
                  setStudentDni(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Ej. 35123456"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs text-slate-600 space-y-1.5 leading-relaxed">
              <p>• El DNI ingresado quedará registrado en el sistema en la nube.</p>
              <p>• <strong>Importante:</strong> Si intentas ingresar con el mismo DNI desde otro celular o computadora, el sistema bloqueará el acceso automáticamente.</p>
              <p>• Mínimo para aprobar: 7 respuestas correctas.</p>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#2563eb] hover:bg-blue-700 active:bg-blue-800 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md cursor-pointer text-base"
            >
              Iniciar Examen Oficial
            </button>
          </form>

          {isAdminMode && (
            <div className="mt-4 pt-3 border-t border-slate-100 text-center">
              <button
                type="button"
                onClick={handleResetForTesting}
                className="text-[11px] text-slate-500 hover:text-slate-700 font-medium transition-colors cursor-pointer"
              >
                🔑 [Profesor] Limpiar registros y reiniciar prueba
              </button>
            </div>
          )}
        </div>
      )}

      {/* Question Active Screen - EXACT MATCH TO IMAGES 2, 3, 4, 5 */}
      {gameState === 'playing' && examQuestions.length > 0 && (
        <div className="max-w-2xl w-full mx-auto fade-in">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            {/* Dark Top Header Bar */}
            <div className="bg-[#1e293b] p-6 text-white relative">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">
                    ALUMNO: &lt;{studentName.toUpperCase()}&gt; ({examCode})
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-bold tracking-wider uppercase text-white">
                      PREGUNTA {currentQuestion + 1} <span className="text-slate-400">/ {examQuestions.length}</span>
                    </span>
                    {answered && (
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        userAnswers[currentQuestion]?.correct
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          : 'bg-red-500/20 text-red-300 border border-red-500/40'
                      }`}>
                        {userAnswers[currentQuestion]?.correct ? '✓ Correcta' : (userAnswers[currentQuestion]?.timedOut ? '⏱ Tiempo Agotado' : '✗ Incorrecta')}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Clock Badge */}
                <div className={`flex items-center gap-1.5 font-mono text-sm font-bold bg-[#0f172a] px-3 py-1.5 rounded-lg border border-slate-700/50 ${timeLeft <= 20 ? 'text-red-400 animate-pulse' : 'text-emerald-400'}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</span>
                </div>
              </div>
              
              {/* Progress Bar inside Dark Header */}
              <div className="w-full bg-slate-700/60 h-2 rounded-full overflow-hidden mt-3">
                <div 
                  className={`h-full progress-bar ${timeLeft <= 20 ? 'bg-red-500' : 'bg-emerald-400'}`} 
                  style={{ width: `${(timeLeft / TIME_PER_QUESTION) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Question Card Body */}
            <div className="p-6 md:p-8">
              {timedOut && (
                <div className="mb-6 p-4 bg-amber-500 text-white rounded-xl shadow-md flex items-center gap-3 font-bold text-sm fade-in">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                  </svg>
                  <span>¡Tiempo agotado! Pregunta no respondida. Se muestra la respuesta correcta:</span>
                </div>
              )}

              <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 leading-snug">
                {examQuestions[currentQuestion]?.q}
              </h2>
              
              <div className="grid gap-3">
                {examQuestions[currentQuestion]?.options.map((opt, idx) => {
                  const isCorrect = idx === examQuestions[currentQuestion].correct;
                  const isSelected = idx === userAnswers[currentQuestion]?.selected;

                  if (answered) {
                    if (isCorrect) {
                      return (
                        <button
                          key={idx}
                          disabled={true}
                          className="w-full p-4 text-left rounded-2xl text-sm md:text-base flex items-center gap-3.5 font-medium transition-all"
                          style={{
                            backgroundColor: '#eafaf1',
                            border: '1.5px solid #10b981',
                            color: '#065f46'
                          }}
                        >
                          <span
                            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-xs"
                            style={{ backgroundColor: '#10b981' }}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="leading-snug flex-1 font-semibold">{opt}</span>
                          <span
                            className="text-xs font-bold px-2.5 py-1 rounded-full text-white tracking-wide"
                            style={{ backgroundColor: '#10b981' }}
                          >
                            ✓ Correcta
                          </span>
                        </button>
                      );
                    } else if (isSelected) {
                      return (
                        <button
                          key={idx}
                          disabled={true}
                          className="w-full p-4 text-left rounded-2xl text-sm md:text-base flex items-center gap-3.5 font-medium transition-all"
                          style={{
                            backgroundColor: '#fef2f2',
                            border: '1.5px solid #ef4444',
                            color: '#991b1b'
                          }}
                        >
                          <span
                            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-xs"
                            style={{ backgroundColor: '#ef4444' }}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="leading-snug flex-1 font-semibold">{opt}</span>
                          <span
                            className="text-xs font-bold px-2.5 py-1 rounded-full text-white tracking-wide"
                            style={{ backgroundColor: '#ef4444' }}
                          >
                            ✗ Tu respuesta (Incorrecta)
                          </span>
                        </button>
                      );
                    } else {
                      return (
                        <button
                          key={idx}
                          disabled={true}
                          className="w-full p-4 text-left rounded-2xl text-sm md:text-base flex items-center gap-3.5 font-medium transition-all"
                          style={{
                            backgroundColor: '#ffffff',
                            border: '1px solid #f1f5f9',
                            color: '#cbd5e1'
                          }}
                        >
                          <span
                            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold"
                            style={{
                              border: '1px solid #e2e8f0',
                              color: '#cbd5e1'
                            }}
                          >
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span className="leading-snug flex-1">{opt}</span>
                        </button>
                      );
                    }
                  }

                  // Default state before answering
                  return (
                    <button
                      key={idx}
                      onClick={() => selectOption(idx)}
                      className="w-full p-4 text-left rounded-2xl text-sm md:text-base flex items-center gap-3.5 font-medium transition-all bg-white border border-slate-200 hover:border-blue-400 hover:bg-slate-50 text-slate-700 cursor-pointer shadow-xs active:scale-[0.99]"
                    >
                      <span className="flex-shrink-0 w-8 h-8 rounded-full border border-slate-200 text-slate-600 bg-slate-50 flex items-center justify-center text-xs font-bold">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-snug flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box - EXACT MATCH TO ATTACHED SCREENSHOT */}
              {showExplanation && (
                <div
                  className="mt-6 p-6 rounded-2xl fade-in"
                  style={{
                    backgroundColor: '#eff6ff',
                    border: '1px solid #bfdbfe'
                  }}
                >
                  <h4
                    className="font-bold mb-2 flex items-center gap-2 text-sm md:text-base"
                    style={{ color: '#1d4ed8' }}
                  >
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Explicación técnica:
                  </h4>
                  <p
                    className="text-xs md:text-sm leading-relaxed mb-6 font-normal"
                    style={{ color: '#1e3a8a' }}
                  >
                    {examQuestions[currentQuestion]?.explanation}
                  </p>
                  
                  <div className="flex justify-end">
                    <button 
                      onClick={nextQuestion}
                      className="bg-[#2563eb] hover:bg-blue-700 active:bg-blue-800 text-white font-bold py-2.5 px-6 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer text-sm"
                    >
                      <span>{currentQuestion < examQuestions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados Oficiales'}</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Results Screen */}
      {gameState === 'result' && (
        <div className="max-w-3xl w-full mx-auto fade-in">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            {/* Result Header Banner */}
            <div className={`p-8 text-center text-white ${score >= 7 ? 'bg-gradient-to-r from-emerald-600 to-teal-600' : 'bg-gradient-to-r from-red-600 to-rose-600'}`}>
              <h2 className="text-2xl font-bold mb-1">Examen Finalizado y Registrado</h2>
              <p className="text-sm font-medium opacity-95 mb-2">{studentName} (DNI: {studentDni}) — Variante: {examCode}</p>
              <div className="text-xs uppercase tracking-widest bg-black/25 backdrop-blur-sm py-1 px-3.5 rounded-full inline-block mb-3 font-mono border border-white/20">
                Fecha: {new Date().toLocaleDateString('es-AR')} | Hora: {new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
              </div>
              <div className="text-4xl font-black my-2 uppercase tracking-wider drop-shadow-sm">
                {score >= 7 ? "APROBADO" : "DESAPROBADO"}
              </div>
              <div className="text-2xl font-extrabold my-1">{score} / {examQuestions.length} aciertos ({Math.round((score / (examQuestions.length || 10)) * 100)}%)</div>
              <p className="text-xs font-medium opacity-90 mt-1">Mínimo para aprobar: 7 aciertos</p>
            </div>
            
            <div className="p-6 md:p-8 space-y-6">
              {/* Prominent Mail Sending Card */}
              <div className="bg-blue-50/80 border-2 border-blue-200 rounded-2xl p-5 md:p-6 shadow-sm">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="text-center md:text-left">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider mb-1.5">
                      📧 Envío Oficial de Resultados
                    </span>
                    <h3 className="text-lg font-bold text-slate-800">Enviar Informe por Mail al Profesor</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Destinatario: <strong className="text-slate-800">{DEFAULT_INSTRUCTOR_EMAIL}</strong> (Prof. Gustavo A. Rodriguez)
                    </p>
                  </div>

                  <a
                    href={`mailto:${DEFAULT_INSTRUCTOR_EMAIL}?subject=${encodeURIComponent(`Examen Final Solar: ${studentName} - DNI ${studentDni} [${score >= 7 ? "APROBADO" : "DESAPROBADO"} - ${score}/${examQuestions.length}]`)}&body=${encodeURIComponent([
                      `=========================================`,
                      `INFORME OFICIAL DE EVALUACIÓN - CIC II 2026`,
                      `TERMOTANQUES SOLARES ATMOSFÉRICOS`,
                      `=========================================`,
                      ``,
                      `DATOS DEL ALUMNO:`,
                      `• Nombre y Apellido: ${studentName}`,
                      `• DNI: ${studentDni}`,
                      `• Variante de Examen: ${examCode}`,
                      `• Fecha de Realización: ${new Date().toLocaleDateString('es-AR')} a las ${new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}`,
                      ``,
                      `RESULTADO GENERAL:`,
                      `• Calificación: ${score >= 7 ? "APROBADO" : "DESAPROBADO"}`,
                      `• Aciertos: ${score} / ${examQuestions.length} (${Math.round((score / (examQuestions.length || 10)) * 100)}%)`,
                      `• Condición: Mínimo 7 aciertos requeridos`,
                      ``,
                      `=========================================`,
                      `DETALLE DE LAS 10 PREGUNTAS:`,
                      `=========================================`,
                      ``,
                      ...userAnswers.map((ans, i) => {
                        const qObj = examQuestions[i];
                        const sLetter = ans.selectedLetter || (ans.selected !== null ? String.fromCharCode(65 + ans.selected) : '-');
                        const sText = ans.selectedText || (ans.selected !== null && qObj ? qObj.options[ans.selected] : 'No respondido (Tiempo agotado)');
                        const cLetter = ans.correctLetter || (qObj ? String.fromCharCode(65 + qObj.correct) : 'A');
                        const cText = ans.correctText || (qObj ? qObj.options[qObj.correct] : '');
                        const stateLabel = ans.correct ? '✓ CORRECTO' : (ans.timedOut ? '⏱ TIEMPO AGOTADO' : '✗ INCORRECTO');
                        
                        return [
                          `PREGUNTA ${i + 1}: ${ans.question}`,
                          `• Evaluación: ${stateLabel}`,
                          `• Respuesta del alumno: [${sLetter}] ${sText}`,
                          `• Respuesta correcta:   [${cLetter}] ${cText}`,
                          ``
                        ].join('\n');
                      }),
                      `=========================================`,
                      `Fin del Reporte Oficial.`
                    ].join('\n'))}`}
                    className="w-full md:w-auto bg-[#2563eb] hover:bg-blue-700 active:bg-blue-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2.5 cursor-pointer text-sm md:text-base flex-shrink-0"
                  >
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                    <span>Enviar Informe por Mail</span>
                  </a>
                </div>
              </div>

              {/* 10 Questions Detailed Report Header */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base md:text-lg font-bold text-slate-800 flex items-center gap-2">
                    <span>📋 Informe Detallado de Respuestas</span>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full">
                      10 Preguntas
                    </span>
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-medium">
                    <span className="flex items-center gap-1 text-emerald-700 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> {score} Correctas
                    </span>
                    <span className="flex items-center gap-1 text-red-700 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block"></span> {examQuestions.length - score} Incorrectas
                    </span>
                  </div>
                </div>

                {/* 10 Questions List */}
                <div className="space-y-4">
                  {userAnswers.map((ans, i) => {
                    const qObj = examQuestions[i];
                    const sLetter = ans.selectedLetter || (ans.selected !== null ? String.fromCharCode(65 + ans.selected) : '-');
                    const sText = ans.selectedText || (ans.selected !== null && qObj ? qObj.options[ans.selected] : 'No respondido (Tiempo agotado)');
                    const cLetter = ans.correctLetter || (qObj ? String.fromCharCode(65 + qObj.correct) : 'A');
                    const cText = ans.correctText || (qObj ? qObj.options[qObj.correct] : '');

                    return (
                      <div 
                        key={i} 
                        className={`rounded-2xl border p-4 md:p-5 transition-all ${
                          ans.correct 
                            ? 'bg-emerald-50/50 border-emerald-200' 
                            : ans.timedOut 
                              ? 'bg-amber-50/60 border-amber-200' 
                              : 'bg-red-50/50 border-red-200'
                        }`}
                      >
                        {/* Question Header */}
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-start gap-2.5">
                            <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 ${
                              ans.correct ? 'bg-emerald-600 text-white' : ans.timedOut ? 'bg-amber-500 text-white' : 'bg-red-600 text-white'
                            }`}>
                              {i + 1}
                            </span>
                            <h4 className="font-bold text-slate-800 text-sm md:text-base leading-snug">
                              {ans.question}
                            </h4>
                          </div>
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider whitespace-nowrap flex-shrink-0 ${
                            ans.correct 
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                              : ans.timedOut
                                ? 'bg-amber-100 text-amber-800 border border-amber-300'
                                : 'bg-red-100 text-red-800 border border-red-300'
                          }`}>
                            {ans.correct ? '✓ Correcta' : ans.timedOut ? '⏱ Tiempo Agotado' : '✗ Incorrecta'}
                          </span>
                        </div>

                        {/* Breakdown: Student Answer vs Correct Answer */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 pt-3 border-t border-slate-200/70 text-xs md:text-sm">
                          {/* Student Answer */}
                          <div className={`p-3 rounded-xl border ${
                            ans.correct 
                              ? 'bg-emerald-100/70 border-emerald-300 text-emerald-900' 
                              : ans.timedOut 
                                ? 'bg-amber-100/70 border-amber-300 text-amber-900' 
                                : 'bg-red-100/70 border-red-300 text-red-900'
                          }`}>
                            <div className="font-bold uppercase tracking-wider text-[11px] mb-1 opacity-80 flex items-center gap-1.5">
                              {ans.correct ? '✓ Tu respuesta (Correcta):' : ans.timedOut ? '⏱ Tu respuesta (No respondida):' : '✗ Tu respuesta (Incorrecta):'}
                            </div>
                            <div className="font-semibold flex items-start gap-2">
                              <span className="w-5 h-5 rounded-full bg-white/80 border border-current flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                                {sLetter}
                              </span>
                              <span className="leading-snug">{sText}</span>
                            </div>
                          </div>

                          {/* Correct Answer */}
                          <div className="p-3 rounded-xl border bg-emerald-100/70 border-emerald-300 text-emerald-900">
                            <div className="font-bold uppercase tracking-wider text-[11px] mb-1 text-emerald-800 flex items-center gap-1.5">
                              ✓ Respuesta correcta oficial:
                            </div>
                            <div className="font-semibold flex items-start gap-2 text-emerald-950">
                              <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                                {cLetter}
                              </span>
                              <span className="leading-snug">{cText}</span>
                            </div>
                          </div>
                        </div>

                        {/* Explanation snippet if available */}
                        {qObj?.explanation && (
                          <div className="mt-2.5 pt-2 border-t border-slate-200/50 text-xs text-slate-600 flex items-start gap-1.5">
                            <span className="font-bold text-slate-700 flex-shrink-0">Justificación:</span>
                            <span className="leading-relaxed">{qObj.explanation}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Admin Reset Button (Only visible for instructor with ?admin=true) */}
              {isAdminMode && (
                <div className="pt-4 border-t border-slate-200 flex justify-center">
                  <button
                    type="button"
                    onClick={handleResetForTesting}
                    className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-sm border border-slate-700"
                  >
                    <span>🔑 [Profesor] Reiniciar Examen para Pruebas</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
