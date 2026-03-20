import { FeedbackTemplate } from '../types';

export const feedbackTemplates: FeedbackTemplate[] = [
  {
    feedback_id: 'f1',
    error_type: 'lac_de',
    title: 'Lạc đề',
    feedback_text: 'Bài viết của em chưa bám sát vào yêu cầu của đề bài. Em đang bàn luận sang một vấn đề khác.',
    suggestion: 'Hãy đọc kỹ lại đề bài, xác định đúng từ khóa và vấn đề trọng tâm cần nghị luận.'
  },
  {
    feedback_id: 'f2',
    error_type: 'thieu_y',
    title: 'Thiếu ý',
    feedback_text: 'Bài viết của em còn thiếu một số ý quan trọng để làm rõ vấn đề.',
    suggestion: 'Em nên bổ sung thêm các ý như: giải thích khái niệm, bàn luận mở rộng, hoặc phản đề.'
  },
  {
    feedback_id: 'f3',
    error_type: 'thieu_dan_chung',
    title: 'Thiếu dẫn chứng',
    feedback_text: 'Bài viết của em mang tính lý thuyết nhiều, chưa có dẫn chứng thực tế để chứng minh.',
    suggestion: 'Hãy đưa vào 1-2 dẫn chứng tiêu biểu, ngắn gọn và phân tích sự liên quan của dẫn chứng với vấn đề.'
  },
  {
    feedback_id: 'f4',
    error_type: 'dan_chung_chua_sat',
    title: 'Dẫn chứng chưa sát',
    feedback_text: 'Dẫn chứng em đưa ra chưa thực sự phù hợp hoặc chưa làm nổi bật được vấn đề đang bàn luận.',
    suggestion: 'Em hãy chọn lọc dẫn chứng tiêu biểu hơn, và nhớ phân tích ngắn gọn ý nghĩa của dẫn chứng đó thay vì chỉ kể lể.'
  },
  {
    feedback_id: 'f5',
    error_type: 'dien_dat_dai_dong',
    title: 'Diễn đạt dài dòng',
    feedback_text: 'Một số câu văn của em còn lủng củng, diễn đạt dài dòng, lặp từ.',
    suggestion: 'Em hãy rèn luyện cách viết câu ngắn gọn, súc tích, đi thẳng vào vấn đề. Chú ý sử dụng từ ngữ chính xác.'
  },
  {
    feedback_id: 'f6',
    error_type: 'lap_y',
    title: 'Lặp ý',
    feedback_text: 'Các ý trong bài viết của em bị lặp lại nhiều lần, chưa có sự phát triển ý mới.',
    suggestion: 'Trước khi viết, em nên lập dàn ý chi tiết để các luận điểm được mạch lạc, rõ ràng và không bị trùng lặp.'
  },
  {
    feedback_id: 'f7',
    error_type: 'mo_bai_chua_ro',
    title: 'Mở bài chưa rõ',
    feedback_text: 'Phần mở bài của em chưa dẫn dắt và nêu bật được vấn đề cần nghị luận.',
    suggestion: 'Em có thể đi từ một câu trích dẫn, một hiện tượng thực tế, hoặc đi thẳng vào vấn đề một cách ấn tượng hơn.'
  },
  {
    feedback_id: 'f8',
    error_type: 'ket_bai_chung_chung',
    title: 'Kết bài chung chung',
    feedback_text: 'Phần kết bài của em còn chung chung, chưa đọng lại ấn tượng hoặc chưa rút ra được bài học sâu sắc.',
    suggestion: 'Hãy khẳng định lại tầm quan trọng của vấn đề và rút ra bài học nhận thức, hành động cụ thể cho bản thân.'
  },
  {
    feedback_id: 'f9',
    error_type: 'thieu_bai_hoc',
    title: 'Thiếu bài học nhận thức và hành động',
    feedback_text: 'Bài viết của em thiếu phần liên hệ bản thân, rút ra bài học nhận thức và hành động.',
    suggestion: 'Nghị luận xã hội luôn cần gắn với thực tiễn. Em hãy thêm 1-2 câu về việc bản thân em nhận thức được điều gì và sẽ hành động ra sao.'
  }
];
