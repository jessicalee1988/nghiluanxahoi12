import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { topics } from '../data/topics';

export const Topics: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col">
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 p-4 sticky top-0 z-10 flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-slate-800 ml-2">10 Chủ đề trọng tâm</h1>
      </div>

      <div className="p-6 space-y-3 flex-1 overflow-y-auto">
        {topics.map((topic, index) => (
          <motion.div 
            key={topic.topic_id}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(`/topics/${topic.topic_id}`)}
            className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center space-x-4 cursor-pointer hover:bg-slate-50 transition-all"
          >
            <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-sm shrink-0">
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-900 text-base mb-1">{topic.topic_name}</h3>
              <p className="text-xs text-slate-500 line-clamp-1 font-sans">{topic.description}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};
