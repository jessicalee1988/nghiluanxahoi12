import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, HelpCircle, ChevronRight } from 'lucide-react';
import { useAppContext } from '../store/AppProvider';

type SupportLevel = 'high' | 'medium' | 'low';

export const OutlineBuilder: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTopicById, currentWritingSession, setCurrentWritingSession } = useAppContext();
  const topic = getTopicById(id || '');

  const [supportLevel, setSupportLevel] = useState<SupportLevel>('medium');
  const [outlineText, setOutlineText] = useState('');

  if (!topic) return <div>Không tìm thấy chủ đề</div>;

  const handleNext = () => {
    setCurrentWritingSession({
      ...currentWritingSession,
      outline_text: outlineText,
    });
    navigate(`/write/${topic.topic_id}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 sticky top-0 z-10 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-slate-900 ml-2">Lập dàn ý</h1>
      </div>

      <div className="p-6 space-y-8 flex-1 overflow-y-auto pb-32">
        {/* Prompt */}
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
          <h3 className="font-bold text-amber-900 mb-2 text-base uppercase tracking-wider">Đề bài</h3>
          <p className="text-slate-800 font-medium leading-relaxed">{topic.prompt}</p>
        </div>

        {/* Support Level Selection */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 flex items-center text-base">
            <HelpCircle className="w-4 h-4 mr-2 text-slate-400" />
            Mức độ hỗ trợ
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'high', label: 'Nhiều' },
              { id: 'medium', label: 'Vừa' },
              { id: 'low', label: 'Tự viết' }
            ].map((level) => (
              <button
                key={level.id}
                onClick={() => setSupportLevel(level.id as SupportLevel)}
                className={`py-3 px-2 rounded-xl text-xs font-bold transition-all ${
                  supportLevel === level.id
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
                    : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50'
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>

        {/* Support Content */}
        <div className="space-y-4">
          {supportLevel === 'high' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-emerald-600 mb-3 flex items-center text-sm">
                <Check className="w-4 h-4 mr-2" />
                Dàn ý mẫu
              </h4>
              <pre className="text-slate-600 whitespace-pre-wrap text-xs leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100/50">
                {topic.outline_sample}
              </pre>
            </div>
          )}

          {(supportLevel === 'high' || supportLevel === 'medium') && (
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-blue-600 mb-3 text-sm">Dàn ý khuyết</h4>
              <pre className="text-slate-600 whitespace-pre-wrap text-xs leading-relaxed bg-blue-50 p-4 rounded-xl border border-blue-100/50">
                {topic.outline_fill}
              </pre>
            </div>
          )}
        </div>

        {/* User Input */}
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-base">Dàn ý của em</h3>
          <textarea
            value={outlineText}
            onChange={(e) => setOutlineText(e.target.value)}
            placeholder="Gõ dàn ý của em vào đây..."
            className="w-full h-64 p-6 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none text-slate-800 leading-relaxed text-sm"
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="fixed bottom-20 md:bottom-6 left-0 right-0 p-6 md:p-0 z-20 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto">
          <button
            onClick={handleNext}
            disabled={!outlineText.trim()}
            className={`w-full font-bold py-4 px-6 rounded-2xl shadow-2xl transition-all flex items-center justify-center text-lg ${
              outlineText.trim()
                ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-slate-900/20 active:scale-95'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            Viết bài ngay
            <ChevronRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  );
};
