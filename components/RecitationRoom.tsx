
import React, { useState } from 'react';
import { Mic, Square, Loader2, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';
import { checkRecitation } from '../services/geminiService';
import { SURAHS } from '../constants';

const RecitationRoom: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [selectedSurah, setSelectedSurah] = useState('الإخلاص');
  const [ayahNumber, setAyahNumber] = useState(1);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);
  
  const [simulatedTranscription, setSimulatedTranscription] = useState('');

  const handleRecitationCheck = async () => {
    if (!simulatedTranscription) return;
    setLoading(true);
    setFeedback(null);
    try {
      const result = await checkRecitation(selectedSurah, ayahNumber, simulatedTranscription);
      setFeedback(result);
    } catch (error) {
      // Avoid logging the raw error object to prevent circular structure serialization issues
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      console.error("Recitation room error:", errorMessage);
      setFeedback({
        isCorrect: false,
        feedback: "حدث خطأ أثناء الاتصال بالخادم الذكي. يرجى التحقق من اتصالك."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="text-emerald-600" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">مصحح التلاوة الذكي</h2>
          <p className="text-slate-500">اقرأ الآية وسيقوم الذكاء الاصطناعي بمساعدتك على تصحيح الأخطاء</p>
        </header>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex-1 min-w-[150px]">
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">السورة</label>
              <select 
                value={selectedSurah}
                onChange={(e) => setSelectedSurah(e.target.value)}
                className="w-full bg-slate-50 border-none text-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-emerald-500 transition-all"
              >
                {SURAHS.map(s => <option key={s.number} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div className="w-24">
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">الآية</label>
              <input 
                type="number"
                value={ayahNumber}
                onChange={(e) => setAyahNumber(parseInt(e.target.value))}
                className="w-full bg-slate-50 border-none text-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 ring-emerald-500 transition-all"
              />
            </div>
          </div>

          <div className="p-8 text-center space-y-6">
            <div className="relative inline-block">
              <div className={`w-32 h-32 rounded-full flex items-center justify-center border-8 transition-all duration-300 ${
                isRecording ? 'border-emerald-100 scale-110' : 'border-slate-50'
              }`}>
                <button
                  onClick={() => setIsRecording(!isRecording)}
                  className={`w-24 h-24 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95 ${
                    isRecording ? 'bg-red-500 animate-pulse' : 'bg-emerald-600'
                  }`}
                >
                  {isRecording ? <Square size={32} className="text-white" /> : <Mic size={36} className="text-white" />}
                </button>
              </div>
              {isRecording && (
                <div className="absolute -inset-4 rounded-full border-2 border-emerald-500/20 animate-ping"></div>
              )}
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-600">اكتب تلاوتك هنا (للمحاكاة)</label>
              <textarea 
                placeholder="مثال: قل هو الله أحد"
                value={simulatedTranscription}
                onChange={(e) => setSimulatedTranscription(e.target.value)}
                className="w-full bg-slate-50 rounded-2xl p-4 border-none text-right quran-font text-xl min-h-[100px] outline-none focus:ring-2 ring-emerald-500 transition-all"
              />
              
              <button
                disabled={loading || !simulatedTranscription}
                onClick={handleRecitationCheck}
                className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl shadow-lg hover:bg-emerald-700 disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
              >
                {loading ? <Loader2 className="animate-spin" /> : 'تحقق من التلاوة'}
              </button>
            </div>
          </div>

          {feedback && (
            <div className={`p-8 border-t transition-all ${feedback.isCorrect ? 'bg-emerald-50' : 'bg-amber-50'}`}>
              <div className="flex items-start gap-4">
                <div className={`mt-1 ${feedback.isCorrect ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {feedback.isCorrect ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                </div>
                <div>
                  <h4 className={`font-bold text-lg ${feedback.isCorrect ? 'text-emerald-900' : 'text-amber-900'}`}>
                    {feedback.isCorrect ? 'أحسنت! تلاوتك صحيحة' : 'تحتاج لبعض التركيز'}
                  </h4>
                  <p className="text-slate-700 mt-2 leading-relaxed">{feedback.feedback}</p>
                  {feedback.correctedText && (
                    <div className="mt-4 p-4 bg-white/50 rounded-xl border border-white">
                      <span className="text-xs font-bold text-slate-400 block mb-1 uppercase">النص الصحيح</span>
                      <p className="quran-font text-xl text-emerald-800">{feedback.correctedText}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecitationRoom;
