import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lightbulb, AlertTriangle, CheckCircle2, PenTool, BookOpen } from 'lucide-react';
import { useAppContext } from '../store/AppProvider';

export const TopicDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTopicById, setCurrentWritingSession } = useAppContext();
  const topic = getTopicById(id || '');

  if (!topic) {
    return <div className="p-4 text-center">Không tìm thấy chủ đề</div>;
  }

  const handleStartOutline = () => {
    setCurrentWritingSession({
      topic_id: topic.topic_id,
      topic_name: topic.topic_name,
    });
    navigate(`/outline/${topic.topic_id}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 sticky top-0 z-10 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-slate-900 ml-2 truncate">{topic.topic_name}</h1>
      </div>

      <div className="p-6 space-y-8 flex-1 overflow-y-auto pb-32">
        {/* Description & Prompt */}
        <div className="space-y-4">
          <p className="text-slate-600 text-base leading-relaxed">{topic.description}</p>
          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <h3 className="font-bold text-amber-900 mb-3 flex items-center text-lg">
              <PenTool className="w-5 h-5 mr-2" />
              Đề bài
            </h3>
            <p className="text-slate-800 font-medium leading-relaxed">{topic.prompt}</p>
          </div>
        </div>

        {/* Main Ideas & Evidence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center text-lg">
              <CheckCircle2 className="w-5 h-5 mr-2 text-emerald-500" />
              Ý chính cần có
            </h3>
            <ul className="space-y-3">
              {topic.main_ideas.map((idea, idx) => (
                <li key={idx} className="flex items-start text-sm text-slate-600 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 mr-3 shrink-0" />
                  {idea}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center text-lg">
              <BookOpen className="w-5 h-5 mr-2 text-blue-500" />
              Dẫn chứng tiêu biểu
            </h3>
            <ul className="space-y-3">
              {topic.evidence.map((ev, idx) => (
                <li key={idx} className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100/50">
                  {ev}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Samples */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Tham khảo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2 text-base">Mở bài mẫu</h3>
              <p className="text-slate-500 italic text-sm leading-relaxed border-l-2 border-slate-200 pl-4">{topic.opening_sample}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2 text-base">Kết bài mẫu</h3>
              <p className="text-slate-500 italic text-sm leading-relaxed border-l-2 border-slate-200 pl-4">{topic.conclusion_sample}</p>
            </div>
          </div>
        </div>

        {/* Tips & Mistakes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100">
            <h3 className="font-bold text-emerald-900 mb-3 flex items-center text-base">
              <Lightbulb className="w-5 h-5 mr-2" />
              Mẹo viết nhanh
            </h3>
            <ul className="space-y-2 text-emerald-800 text-xs">
              {topic.quick_tips.map((tip, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="mr-2 font-bold">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-rose-50/50 p-6 rounded-2xl border border-rose-100">
            <h3 className="font-bold text-rose-900 mb-3 flex items-center text-base">
              <AlertTriangle className="w-5 h-5 mr-2" />
              Lỗi thường gặp
            </h3>
            <ul className="space-y-2 text-rose-800 text-xs">
              {topic.common_mistakes.map((mistake, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="mr-2 font-bold">•</span>
                  {mistake}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="fixed bottom-20 md:bottom-6 left-0 right-0 p-6 md:p-0 z-20 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto">
          <button
            onClick={handleStartOutline}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-2xl shadow-2xl shadow-slate-900/20 transition-all active:scale-95 flex items-center justify-center text-lg"
          >
            <PenTool className="w-5 h-5 mr-2" />
            Bắt đầu lập dàn ý
          </button>
        </div>
      </div>
    </div>
  );
};
