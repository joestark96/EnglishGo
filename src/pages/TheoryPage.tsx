import React, { useState, useEffect } from 'react';
import { unitTheories } from '../data/theoryData';
import { BookOpen, Volume2, Search, Sparkles, AlertTriangle, GraduationCap, Download, Check } from 'lucide-react';
import { sound } from '../services/sound';
import { audioStorage, DownloadProgress } from '../services/audioStorage';
import { SpeechPracticeButton } from '../components/SpeechPracticeButton';

interface TheoryPageProps {
  initialUnitNumber?: number | null;
  showIpa: boolean;
}

export const TheoryPage: React.FC<TheoryPageProps> = ({ initialUnitNumber, showIpa }) => {
  const [selectedUnit, setSelectedUnit] = useState<number>(initialUnitNumber ?? 0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [downloadProgress, setDownloadProgress] = useState<DownloadProgress | null>(null);
  const [downloadedUnitDone, setDownloadedUnitDone] = useState<number | null>(null);
  const [downloadingExample, setDownloadingExample] = useState<string | null>(null);

  const handleDownloadUnitAudios = async () => {
    const texts = currentTheory.sections.flatMap((s) => s.examples.map((ex) => ex.english));
    if (texts.length === 0) return;
    sound.playTap();
    setDownloadedUnitDone(null);
    await audioStorage.downloadBatch(texts, sound.getDefaultVoice(), (prog) => {
      setDownloadProgress(prog);
    });
    setDownloadProgress(null);
    setDownloadedUnitDone(currentTheory.unitId);
    sound.playCorrect();
  };

  const handleDownloadSingleExample = async (e: React.MouseEvent, english: string) => {
    e.stopPropagation();
    sound.playTap();
    setDownloadingExample(english);
    await audioStorage.downloadAudioFileToDevice(english, sound.getDefaultVoice());
    setDownloadingExample(null);
  };

  useEffect(() => {
    if (initialUnitNumber !== null && initialUnitNumber !== undefined) {
      setSelectedUnit(initialUnitNumber);
    }
  }, [initialUnitNumber]);

  const currentTheory =
    unitTheories.find((u) => u.unitId === selectedUnit) || unitTheories[0];

  const filteredSections = searchQuery.trim()
    ? unitTheories.flatMap((u) =>
        u.sections
          .filter(
            (s) =>
              (selectedCategory === 'all' || s.category === selectedCategory) &&
              (s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                s.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                s.content.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (s.formula && s.formula.toLowerCase().includes(searchQuery.toLowerCase())))
          )
          .map((s) => ({ ...s, unitNumber: u.unitId, unitTitle: u.title }))
      )
    : currentTheory.sections
        .filter((s) => selectedCategory === 'all' || s.category === selectedCategory)
        .map((s) => ({
          ...s,
          unitNumber: currentTheory.unitId,
          unitTitle: currentTheory.title,
        }));

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-28">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-gray-800 dark:text-white flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-duo-blue" />
          Enciclopedia Gramatical y Teoría (Unidades 0–23)
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Fórmulas gramaticales, pronunciación IPA, consejos de examen Cambridge/Oxford y ejemplos con voz nativa.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar tema gramatical (ej. Present Perfect, Passive, Phrasal Verbs, IPA...)"
          aria-label="Buscar tema gramatical"
          className="w-full pl-11 pr-4 py-3 rounded-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm font-bold text-gray-800 dark:text-white focus:border-duo-blue outline-none"
        />
      </div>

      {/* Unit Selector Pills */}
      {!searchQuery.trim() && (
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4">
          {unitTheories.map((u) => (
            <button
              key={u.unitId}
              onClick={() => {
                sound.playTap();
                setSelectedUnit(u.unitId);
              }}
              className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap border-2 transition-all ${
                selectedUnit === u.unitId
                  ? 'bg-duo-blue text-white border-duo-blue shadow-sm'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
              }`}
            >
              U{u.unitId} • {u.stageLabel}
            </button>
          ))}
        </div>
      )}

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {[
          { id: 'all', label: 'Todo' },
          { id: 'grammar', label: 'Gramática' },
          { id: 'phonetics', label: 'Fonética IPA' },
          { id: 'vocabulary', label: 'Vocabulario' },
          { id: 'culture', label: 'Cultura & Uso' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition ${
              selectedCategory === cat.id
                ? 'bg-duo-green text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Current Unit Banner */}
      {!searchQuery.trim() && (
        <div className="mb-6 p-5 rounded-3xl bg-duo-blue/10 border-2 border-duo-blue/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase text-duo-blue">
              Unidad {currentTheory.unitId} • {currentTheory.stageLabel}
            </div>
            <h2 className="text-xl font-black text-gray-800 dark:text-white mt-0.5">
              {currentTheory.title}
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">
              {currentTheory.description}
            </p>
          </div>
          <button
            type="button"
            onClick={handleDownloadUnitAudios}
            disabled={Boolean(downloadProgress)}
            className="px-4 py-2.5 rounded-2xl bg-duo-blue hover:bg-duo-blue-dark text-white font-extrabold text-xs flex items-center gap-2 shrink-0 transition disabled:opacity-60"
            title="Guardar todos los audios de esta unidad para escucharlos sin internet"
          >
            {downloadedUnitDone === currentTheory.unitId ? (
              <>
                <Check className="w-4 h-4" />
                <span>Audios Offline Listos</span>
              </>
            ) : downloadProgress ? (
              <>
                <Download className="w-4 h-4 animate-bounce" />
                <span>
                  Descargando {downloadProgress.completed}/{downloadProgress.total}...
                </span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Descargar Audios Offline</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Sections */}
      <div className="space-y-6">
        {filteredSections.map((sec) => (
          <div
            key={sec.id}
            className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-3xl p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-blue-100 dark:bg-blue-900/40 text-duo-blue">
                Unidad {sec.unitNumber} • {sec.category}
              </span>
            </div>

            <h3 className="text-lg font-black text-gray-800 dark:text-white mb-1">{sec.title}</h3>
            <p className="text-xs font-bold text-duo-blue mb-3">{sec.englishSubtitle}</p>

            <div className="space-y-2 mb-4">
              {sec.content.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {sec.formula && (
              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border-2 border-duo-yellow/50 mb-4 flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-duo-yellow shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-extrabold uppercase text-duo-yellow-dark">
                    Fórmula / Regla Clave
                  </div>
                  <div className="text-sm font-mono font-bold text-gray-800 dark:text-amber-100">
                    {sec.formula}
                  </div>
                </div>
              </div>
            )}

            {sec.commonMistakes && sec.commonMistakes.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 mb-4 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-duo-red">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Errores Comunes a Evitar</span>
                </div>
                {sec.commonMistakes.map((m, mIdx) => (
                  <div key={mIdx} className="text-xs space-y-0.5">
                    <div>
                      <span className="line-through text-red-600 dark:text-red-400 font-bold">
                        ✗ {m.wrong}
                      </span>{' '}
                      →{' '}
                      <span className="text-emerald-700 dark:text-emerald-300 font-extrabold">
                        ✓ {m.right}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{m.note}</p>
                  </div>
                ))}
              </div>
            )}

            {sec.cambridgeTip && (
              <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/60 mb-4 flex items-start gap-2.5">
                <GraduationCap className="w-5 h-5 text-duo-purple shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-extrabold uppercase text-duo-purple">
                    Consejo de Examen Cambridge
                  </div>
                  <p className="text-xs text-gray-700 dark:text-purple-100 mt-0.5">
                    {sec.cambridgeTip}
                  </p>
                </div>
              </div>
            )}

            {/* Examples */}
            <div className="space-y-2.5">
              {sec.examples.map((ex, i) => (
                <div
                  key={i}
                  onClick={() => sound.speakEnglish(ex.english)}
                  className="p-3.5 rounded-2xl bg-gray-50 dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 hover:border-duo-blue cursor-pointer transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex-1">
                    <div className="text-sm font-extrabold text-gray-800 dark:text-white">
                      {ex.english}
                    </div>
                    {showIpa && ex.ipa && (
                      <div className="text-xs font-mono text-purple-600 dark:text-purple-400">
                        {ex.ipa}
                      </div>
                    )}
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {ex.spanish}
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-2 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <SpeechPracticeButton targetText={ex.english} compact />
                    <button
                      type="button"
                      onClick={() => sound.speakEnglish(ex.english)}
                      aria-label={`Escuchar ejemplo: ${ex.english}`}
                      className="p-2.5 rounded-xl bg-duo-blue/10 text-duo-blue hover:bg-duo-blue hover:text-white transition"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDownloadSingleExample(e, ex.english)}
                      disabled={downloadingExample === ex.english}
                      aria-label={`Descargar audio MP3: ${ex.english}`}
                      title="Descargar audio MP3 localmente"
                      className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500 hover:text-white transition"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
