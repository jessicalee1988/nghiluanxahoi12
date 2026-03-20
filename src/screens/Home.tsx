import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, PenTool, Bookmark } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col items-center justify-center p-6 pb-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <header className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-2">Nghị luận xã hội</h1>
          <p className="text-slate-500 font-serif italic">Học văn 12 • Viết đúng ý, chắc lập luận</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Ngân hàng đề */}
          <motion.button
            whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/topics')}
            className="bg-white p-8 rounded-[2rem] shadow-lg shadow-navy-900/5 border border-slate-100 flex flex-col items-center text-center group transition-all"
          >
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Đề bài</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Khám phá kho đề thi phong phú các chủ đề xã hội.
            </p>
          </motion.button>

          {/* Card 2: Luyện viết tự do */}
          <motion.button
            whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/custom-write')}
            className="bg-white p-8 rounded-[2rem] shadow-lg shadow-navy-900/5 border border-slate-100 flex flex-col items-center text-center group transition-all"
          >
            <div className="w-16 h-16 bg-gold-50 text-gold-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
              <PenTool className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Tự viết bài</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Tự nhập đề bài và nhận phản hồi chi tiết từ AI.
            </p>
          </motion.button>

          {/* Card 3: Kho lưu trữ */}
          <motion.button
            whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/saved')}
            className="bg-white p-8 rounded-[2rem] shadow-lg shadow-navy-900/5 border border-slate-100 flex flex-col items-center text-center group transition-all"
          >
            <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
              <Bookmark className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Đã lưu</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Xem lại các bài viết đã hoàn thành của bạn.
            </p>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
