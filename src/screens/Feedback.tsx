import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Edit3, Save, CheckCircle2, AlertTriangle, BookOpen, MessageSquare, ThumbsUp } from 'lucide-react';
import { useAppContext } from '../store/AppProvider';
import Markdown from 'react-markdown';

export const Feedback: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { writings } = useAppContext();
  
  const writing = writings.find(w => w.writing_id === id);

  if (!writing || !writing.ai_feedback) {
    return <div className="p-4 text-center">Không tìm thấy bài viết hoặc chưa có nhận xét</div>;
  }

  const fb = writing.ai_feedback;

  const sections = [
    { title: 'Nhận xét chung', content: fb.general, icon: ThumbsUp, color: 'text-emerald-700', bg: 'bg-emerald-50/50', border: 'border-emerald-100' },
    { title: 'Đúng vấn đề', content: fb.relevance, icon: CheckCircle2, color: 'text-blue-700', bg: 'bg-blue-50/50', border: 'border-blue-100' },
    { title: 'Ý và bố cục', content: fb.structure, icon: BookOpen, color: 'text-indigo-700', bg: 'bg-indigo-50/50', border: 'border-indigo-100' },
    { title: 'Dẫn chứng', content: fb.evidence, icon: AlertTriangle, color: 'text-amber-700', bg: 'bg-amber-50/50', border: 'border-amber-100' },
    { title: 'Diễn đạt', content: fb.expression, icon: MessageSquare, color: 'text-purple-700', bg: 'bg-purple-50/50', border: 'border-purple-100' },
    { title: 'Gợi ý sửa', content: fb.suggestions, icon: Edit3, color: 'text-rose-700', bg: 'bg-rose-50/50', border: 'border-rose-100' },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 sticky top-0 z-10 flex items-center">
        <button onClick={() => navigate('/saved')} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="ml-2 flex-1 min-w-0">
          <h1 className="text-xl font-bold text-slate-900 truncate">Kết quả chấm điểm</h1>
          <p className="text-xs text-slate-500 truncate">{writing.topic_name}</p>
        </div>
      </div>

      <div className="p-6 space-y-8 flex-1 overflow-y-auto pb-32">
        {/* Score Card */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col items-center text-center shadow-2xl shadow-slate-900/20">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Nhận xét tổng quát</div>
          <div className="text-slate-300 font-medium text-lg italic leading-relaxed">
            "{fb.general}"
          </div>
        </div>

        {/* Feedback Sections */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Nhận xét chi tiết</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sections.map((section, idx) => (
              <div key={idx} className={`p-6 rounded-2xl border ${section.border} ${section.bg}`}>
                <h3 className={`font-bold ${section.color} mb-3 flex items-center text-sm`}>
                  <section.icon className="w-4 h-4 mr-2" />
                  {section.title}
                </h3>
                <div className="text-slate-700 text-sm leading-relaxed prose prose-sm max-w-none prose-p:leading-relaxed">
                  <Markdown>{section.content}</Markdown>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Original Text */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Bài viết của em</h2>
          <div className="bg-white p-6 rounded-2xl border border-slate-100">
            <p className="text-slate-700 whitespace-pre-wrap leading-relaxed text-sm italic">"{writing.essay_text}"</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-20 md:bottom-6 left-0 right-0 p-6 md:p-0 z-20 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/saved')}
            className="flex items-center justify-center py-4 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-colors text-sm"
          >
            <Save className="w-4 h-4 mr-2" />
            Đóng
          </button>
          <button
            onClick={() => navigate(`/rewrite/${writing.writing_id}`)}
            className="flex items-center justify-center py-4 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-2xl shadow-slate-900/20 transition-all text-sm"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Viết lại
          </button>
        </div>
      </div>
    </div>
  );
};
