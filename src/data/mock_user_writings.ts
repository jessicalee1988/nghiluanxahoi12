import { UserWriting } from '../types';

export const mockUserWritings: UserWriting[] = [
  {
    writing_id: 'w1',
    student_name: 'Học sinh A',
    topic_id: 't1',
    topic_name: 'Lý tưởng sống',
    outline_text: '- Mở đoạn: Giới thiệu lý tưởng sống.\n- Thân đoạn: Giải thích, vai trò, dẫn chứng Bác Hồ.\n- Kết đoạn: Bài học.',
    essay_text: 'Lý tưởng sống rất quan trọng với thanh niên. Nó giúp ta có mục tiêu để phấn đấu. Nếu không có lý tưởng, ta sẽ sống hoài sống phí. Ví dụ như Bác Hồ đã tìm đường cứu nước. Vì vậy, chúng ta cần có lý tưởng sống.',
    status: 'da_nhan_xet',
    ai_feedback: {
      general: 'Bài viết của em đã chạm được vào vấn đề cốt lõi là vai trò của lý tưởng sống. Tuy nhiên, đoạn văn còn khá ngắn và các ý triển khai chưa thực sự sâu sắc.',
      relevance: 'Em đã đi đúng hướng, xác định đúng vấn đề cần nghị luận là "lý tưởng sống".',
      structure: 'Bố cục cơ bản có mở, thân, kết nhưng các phần chưa được phát triển đầy đủ. Phần giải thích khái niệm còn thiếu.',
      evidence: 'Em có đưa ra dẫn chứng về Bác Hồ, nhưng chưa phân tích được dẫn chứng đó thể hiện lý tưởng sống như thế nào và mang lại kết quả gì.',
      expression: 'Câu văn ngắn gọn, dễ hiểu nhưng còn đơn điệu, thiếu các từ ngữ liên kết để tạo sự mạch lạc.',
      suggestions: '1. Thêm 1 câu giải thích ngắn gọn: Lý tưởng sống là gì?\n2. Phân tích sâu hơn vai trò: Nó tạo động lực ra sao khi gặp khó khăn?\n3. Phân tích dẫn chứng Bác Hồ rõ hơn: Lý tưởng giải phóng dân tộc đã giúp Người vượt qua gian khổ như thế nào?\n4. Thêm bài học hành động cụ thể cho bản thân em hiện tại.'
    },
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    writing_id: 'w2',
    student_name: 'Học sinh A',
    topic_id: 't2',
    topic_name: 'Khát vọng vươn lên',
    outline_text: 'Khát vọng vươn lên giúp ta thành công.',
    essay_text: 'Khát vọng vươn lên là điều ai cũng cần có. Nó giúp ta vượt qua khó khăn để đạt được thành công trong cuộc sống. Những người không có khát vọng sẽ thất bại.',
    status: 'da_luu',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString()
  }
];
