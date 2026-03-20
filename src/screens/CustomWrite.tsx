import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Send, AlertCircle, ChevronDown } from 'lucide-react';
import { useAppContext } from '../store/AppProvider';
import { generateFeedback } from '../services/ai';
import { UserWriting } from '../types';
import { topics } from '../data/topics';

export const CustomWrite: React.FC = () => {
  const navigate = useNavigate();
  const { addWriting } = useAppContext();

  const [selectedTopicId, setSelectedTopicId] = useState<string>('');
  const [essayText, setEssayText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const wordCount = essayText.trim() ? essayText.trim().split(/\s+/).length : 0;
  const selectedTopic = topics.find(t => t.topic_id === selectedTopicId);

  const handleSave = () => {
    if (!selectedTopic) {
      setError('Em cần chọn một chủ đề trước khi lưu nhé.');
      return;
    }
    const newWriting: UserWriting = {
      writing_id: `custom_${Date.now()}`,
      student_name: 'Học sinh',
      topic_id: selectedTopic.topic_id,
      topic_name: selectedTopic.topic_name,
      outline_text: '',
      essay_text: essayText,
      status: 'da_luu',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    addWriting(newWriting);
    navigate('/saved');
  };

  const handleFeedback = async () => {
    if (!selectedTopic) {
      setError('Em cần chọn một chủ đề để AI có thể chấm điểm chính xác nhé.');
      return;
    }
    if (wordCount < 50) {
      setError('Bài viết quá ngắn. Em hãy viết ít nhất 50 chữ nhé.');
      return;
    }
    setError(null);
    setIsSubmitting(true);

    try {
      const feedback = await generateFeedback(selectedTopic.prompt, essayText);
      const newWriting: UserWriting = {
        writing_id: `custom_${Date.now()}`,
        student_name: 'Học sinh',
        topic_id: selectedTopic.topic_id,
        topic_name: selectedTopic.topic_name,
        outline_text: '',
        essay_text: essayText,
        status: 'da_nhan_xet',
        ai_feedback: feedback,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      addWriting(newWriting);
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
          <h1 className="text-xl font-bold text-slate-900 truncate">Tự viết bài</h1>
        </div>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto pb-32">
        {/* Topic Selection */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Chọn chủ đề</label>
          <div className="relative">
            <select
              value={selectedTopicId}
              onChange={(e) => setSelectedTopicId(e.target.value)}
              className="w-full appearance-none p-4 pr-10 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-slate-900 focus:border-transparent text-slate-800 font-medium text-base"
            >
              <option value="" disabled>-- Chọn một chủ đề --</option>
              {topics.map(t => (
                <option key={t.topic_id} value={t.topic_id}>
                  {t.topic_name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Display Prompt if selected */}
        {selectedTopic && (
          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <h3 className="font-bold text-amber-900 mb-2 text-base uppercase tracking-wider">Đề bài</h3>
            <p className="text-slate-800 font-medium leading-relaxed">{selectedTopic.prompt}</p>
          </div>
        )}

        {/* Writing Area */}
        <div className="space-y-2 relative">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Bài làm</label>
          <textarea
            value={essayText}
            onChange={(e) => setEssayText(e.target.value)}
            placeholder={selectedTopicId ? "Bắt đầu viết bài của em tại đây..." : "Vui lòng chọn chủ đề trước khi viết..."}
            className="w-full h-[50vh] p-6 bg-white border border-slate-100 rounded-2xl focus:ring-2 focus:ring-slate-900 focus:border-transparent resize-none text-slate-800 leading-relaxed text-base disabled:bg-slate-50 disabled:text-slate-400"
            disabled={!selectedTopicId}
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
            disabled={!essayText.trim() || isSubmitting || !selectedTopicId}
            className="flex items-center justify-center py-4 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-colors disabled:opacity-50 text-sm"
          >
            <Save className="w-4 h-4 mr-2" />
            Lưu nháp
          </button>
          <button
            onClick={handleFeedback}
            disabled={!essayText.trim() || isSubmitting || !selectedTopicId}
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
