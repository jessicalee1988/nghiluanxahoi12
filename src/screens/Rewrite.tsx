import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, SplitSquareHorizontal, Edit3 } from 'lucide-react';
import { useAppContext } from '../store/AppProvider';

export const Rewrite: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { writings, updateWriting } = useAppContext();
  
  const writing = writings.find(w => w.writing_id === id);

  const [revisedText, setRevisedText] = useState(writing?.revised_essay_text || writing?.essay_text || '');
  const [revisionNote, setRevisionNote] = useState(writing?.revision_note || '');
  const [showCompare, setShowCompare] = useState(false);

  if (!writing) {
    return <div className="p-4 text-center">Không tìm thấy bài viết</div>;
  }

  const handleSave = () => {
    updateWriting(writing.writing_id, {
      revised_essay_text: revisedText,
      revision_note: revisionNote,
      status: 'da_viet_lai',
    });
    navigate('/saved');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 sticky top-0 z-10 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="ml-2 flex-1 min-w-0">
          <h1 className="text-xl font-bold text-slate-900 truncate">Viết lại bài</h1>
          <p className="text-xs text-slate-500 truncate">{writing.topic_name}</p>
        </div>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto pb-32">
        {/* Toggle Compare */}
        <div className="flex justify-end">
          <button
            onClick={() => setShowCompare(!showCompare)}
            className="flex items-center text-xs font-bold text-slate-600 bg-slate-100 px-4 py-2 rounded-xl hover:bg-slate-200 transition-colors"
          >
            <SplitSquareHorizontal className="w-4 h-4 mr-2" />
            {showCompare ? 'Ẩn bài cũ' : 'So sánh'}
          </button>
        </div>

        {/* Compare View */}
        {showCompare && (
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <h3 className="font-bold text-slate-400 mb-3 flex items-center text-[10px] uppercase tracking-widest">
              Bản gốc
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed italic">
              {writing.essay_text}
            </p>
          </div>
        )}

        {/* AI Suggestions Snippet */}
        {writing.ai_feedback && (
          <div className="bg-rose-50/50 p-6 rounded-2xl border border-rose-100">
            <h3 className="font-bold text-rose-700 mb-3 flex items-center text-sm">
              <Edit3 className="w-4 h-4 mr-2" />
              Gợi ý sửa từ AI
            </h3>
            <p className="text-rose-800 text-sm leading-relaxed">
              {writing.ai_feedback.suggestions || "Hãy tập trung vào việc cải thiện diễn đạt và bổ sung dẫn chứng."}
            </p>
          </div>
        )}

        {/* Rewrite Area */}
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-base">Bản viết lại</h3>
          <textarea
            value={revisedText}
            onChange={(e) => setRevisedText(e.target.value)}
            className="w-full h-80 p-6 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none text-slate-800 leading-relaxed text-base"
          />
        </div>

        {/* Revision Note */}
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-base">Ghi chú <span className="text-slate-400 font-normal text-xs ml-1">(Tùy chọn)</span></h3>
          <textarea
            value={revisionNote}
            onChange={(e) => setRevisionNote(e.target.value)}
            placeholder="Em đã sửa những gì?..."
            className="w-full h-32 p-6 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none text-slate-700 text-sm leading-relaxed"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-20 md:bottom-6 left-0 right-0 p-6 md:p-0 z-20 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto">
          <button
            onClick={handleSave}
            disabled={!revisedText.trim()}
            className="w-full flex items-center justify-center py-4 px-6 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-2xl shadow-slate-900/20 transition-all active:scale-95 disabled:opacity-50 text-lg"
          >
            <Save className="w-5 h-5 mr-2" />
            Lưu bản viết lại
          </button>
        </div>
      </div>
    </div>
  );
};
