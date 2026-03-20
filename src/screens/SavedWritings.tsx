import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, CheckCircle2, RefreshCw, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../store/AppProvider';

export const SavedWritings: React.FC = () => {
  const navigate = useNavigate();
  const { writings } = useAppContext();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'da_luu':
        return <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] rounded-lg font-bold uppercase tracking-wider flex items-center"><FileText className="w-3 h-3 mr-1" /> Nháp</span>;
      case 'da_nhan_xet':
        return <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] rounded-lg font-bold uppercase tracking-wider flex items-center"><CheckCircle2 className="w-3 h-3 mr-1" /> Đã chấm</span>;
      case 'da_viet_lai':
        return <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-[10px] rounded-lg font-bold uppercase tracking-wider flex items-center"><RefreshCw className="w-3 h-3 mr-1" /> Đã sửa</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col">
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/60 p-4 sticky top-0 z-10 flex items-center shadow-sm">
        <button onClick={() => navigate('/')} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="ml-2 flex-1 min-w-0">
          <h1 className="text-xl font-bold text-slate-800 truncate">Bài viết của em</h1>
          <p className="text-xs text-slate-500 truncate font-sans">Nơi lưu trữ hành trình tiến bộ</p>
        </div>
      </div>

      <div className="p-6 space-y-4 flex-1 overflow-y-auto">
        {writings.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-slate-300" />
            </div>
            <p className="text-slate-500 font-medium">Bạn chưa có bài viết nào.</p>
            <button 
              onClick={() => navigate('/topics')}
              className="mt-6 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors"
            >
              Bắt đầu viết
            </button>
          </div>
        ) : (
          writings.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()).map((writing) => (
            <motion.div 
              key={writing.writing_id}
              whileHover={{ y: -2 }}
              onClick={() => navigate(writing.status === 'da_nhan_xet' || writing.status === 'da_viet_lai' ? `/feedback/${writing.writing_id}` : `/topics/${writing.topic_id}`)}
              className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-4">
                {getStatusBadge(writing.status)}
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  {new Date(writing.created_at).toLocaleDateString('vi-VN')}
                </div>
              </div>
              
              <h3 className="font-bold text-slate-900 text-lg mb-2 line-clamp-1 leading-tight">
                {writing.topic_name}
              </h3>
              
              <p className="text-slate-500 text-sm line-clamp-2 italic mb-4">
                "{writing.essay_text}"
              </p>

              <div className="flex items-center text-xs font-bold text-slate-900">
                Xem chi tiết <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
