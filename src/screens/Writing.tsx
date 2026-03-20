import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Send, ChevronDown, ChevronUp, AlertCircle, Lightbulb } from 'lucide-react';
import { useAppContext } from '../store/AppProvider';
import { generateFeedback } from '../services/ai';
import { UserWriting } from '../types';

export const Writing: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTopicById, currentWritingSession, addWriting, setCurrentWritingSession } = useAppContext();
  const topic = getTopicById(id || '');

  const [essayText, setEssayText] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!currentWritingSession || currentWritingSession.topic_id !== id) {
      navigate(`/topics/${id}`);
    }
  }, [currentWritingSession, id, navigate]);

  if (!topic || !currentWritingSession) return null;

  const wordCount = essayText.trim() ? essayText.trim().split(/\s+/).length : 0;

  const handleSave = () => {
    const newWriting: UserWriting = {
      writing_id: `w_${Date.now()}`,
      student_name: 'Học sinh',
      topic_id: topic.topic_id,
      topic_name: topic.topic_name,
      outline_text: currentWritingSession.outline_text || '',
      essay_text: essayText,
      status: 'da_luu',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    addWriting(newWriting);
    navigate('/saved');
  };

  const handleFeedback = async () => {
    if (wordCount < 50) {
      setError('Bài viết quá ngắn. Hãy viết ít nhất 50 chữ nhé.');
      return;
    }
    setError(null);
    setIsSubmitting(true);

    try {
      const feedback = await generateFeedback(topic.prompt, essayText);
      const newWriting: UserWriting = {
        writing_id: `w_${Date.now()}`,
        student_name: 'Học sinh',
        topic_id: topic.topic_id,
        topic_name: topic.topic_name,
        outline_text: currentWritingSession.outline_text || '',
        essay_text: essayText,
        status: 'da_nhan_xet',
        ai_feedback: feedback,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      addWriting(newWriting);
      setCurrentWritingSession(null);
      navigate(`/feedback/${newWriting.writing_id}`);
    } catch (err) {
      setError('Có lỗi xảy ra khi gọi AI. Vui lòng thử lại sau.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-100 p-4 sticky top-0 z-10 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="ml-2 flex-1 min-w-0">
          <h1 className="text-xl font-bold text-slate-900 truncate">Viết bài</h1>
          <p className="text-xs text-slate-500 truncate">{topic.topic_name}</p>
        </div>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto pb-32">
        {/* Prompt */}
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
          <h3 className="font-bold text-amber-900 mb-2 text-base uppercase tracking-wider">Đề bài</h3>
          <p className="text-slate-800 font-medium leading-relaxed">{topic.prompt}</p>
        </div>

        {/* Hints Accordion */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <button
            onClick={() => setShowHints(!showHints)}
            className="w-full p-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
          >
            <span className="font-bold text-slate-700 flex items-center text-sm">
              <Lightbulb className="w-4 h-4 mr-2 text-amber-500" />
              Gợi ý nhanh
            </span>
            {showHints ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>
          
          {showHints && (
            <div className="p-5 space-y-6 border-t border-slate-100">
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-widest">Từ khóa</h4>
                <div className="flex flex-wrap gap-2">
                  {topic.keywords.map((kw, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg font-bold">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-slate-400 mb-3 uppercase tracking-widest">Ý chính</h4>
                <ul className="space-y-2 text-xs text-slate-600">
                  {topic.main_ideas.map((idea, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2 text-slate-300">•</span>
                      {idea}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Writing Area */}
        <div className="space-y-2 relative">
          <textarea
            value={essayText}
            onChange={(e) => setEssayText(e.target.value)}
            placeholder="Bắt đầu viết bài của em tại đây..."
            className="w-full h-[50vh] p-6 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none text-slate-800 leading-relaxed text-base"
          />
          <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-lg border border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            {wordCount} chữ
          </div>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-600 p-4 rounded-xl flex items-center text-sm border border-rose-100 font-bold">
            <AlertCircle className="w-4 h-4 mr-2 shrink-0" />
            {error}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-20 md:bottom-6 left-0 right-0 p-6 md:p-0 z-20 pointer-events-none">
        <div className="max-w-md mx-auto pointer-events-auto grid grid-cols-2 gap-3">
          <button
            onClick={handleSave}
            disabled={!essayText.trim() || isSubmitting}
            className="flex items-center justify-center py-4 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-colors disabled:opacity-50 text-sm"
          >
            <Save className="w-4 h-4 mr-2" />
            Lưu nháp
          </button>
          <button
            onClick={handleFeedback}
            disabled={!essayText.trim() || isSubmitting}
            className="flex items-center justify-center py-4 px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl shadow-2xl shadow-slate-900/20 transition-all disabled:opacity-50 text-sm"
          >
            {isSubmitting ? (
              <span className="animate-pulse">Đang chấm...</span>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Chấm điểm
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
