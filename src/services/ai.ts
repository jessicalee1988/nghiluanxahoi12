import { AIFeedback } from '../types';

export const generateFeedback = async (topicPrompt: string, essayText: string): Promise<AIFeedback> => {
  const prompt = `
    Đóng vai một giáo viên Ngữ văn THPT tâm huyết, gần gũi và truyền cảm hứng. Học sinh lớp 12 của bạn vừa nộp một đoạn văn/bài văn nghị luận xã hội.
    Đề bài: "${topicPrompt}"
    Bài làm của học sinh: "${essayText}"

    Hãy nhận xét bài làm của học sinh theo các tiêu chí sau:
    1. Sử dụng tiếng Việt tự nhiên, gần gũi, xưng "cô/thầy" và gọi "em". Tránh giọng điệu chấm điểm khô cứng, máy móc.
    2. LUÔN bắt đầu bằng việc khen ngợi, ghi nhận điểm mạnh, sự cố gắng của học sinh trước. Sau đó mới khéo léo chỉ ra những điểm cần cải thiện.
    3. Tránh lặp lại cùng một mẫu câu (ví dụ: đừng câu nào cũng bắt đầu bằng "Em đã...", "Bài viết của em..."). Hãy diễn đạt linh hoạt, uyển chuyển như đang trò chuyện trực tiếp.
    4. Gợi ý sửa phải thật ngắn gọn, thiết thực, đi thẳng vào vấn đề, phù hợp với tư duy và cách viết của học sinh lớp 12 ôn thi THPT Quốc gia.

    Hãy chia phản hồi thành 6 phần rõ ràng và trả về định dạng JSON:
    - general (Nhận xét chung): Đánh giá tổng quan, cảm nhận đầu tiên về bài viết, ghi nhận nỗ lực.
    - relevance (Đúng vấn đề): Bài viết có đi đúng hướng, bám sát yêu cầu đề bài không? Có bị lạc đề hay lan man không?
    - structure (Ý và bố cục): Bố cục có mạch lạc không? Các luận điểm (giải thích, bàn luận, bài học) có rõ ràng và logic không?
    - evidence (Dẫn chứng): Dẫn chứng có tiêu biểu, mới mẻ và thuyết phục không? Đã biết cách phân tích dẫn chứng chưa hay chỉ mới liệt kê?
    - expression (Diễn đạt): Văn phong, từ ngữ, câu cú. Có mắc lỗi lặp từ, lủng củng hay diễn đạt chưa thoát ý không?
    - suggestions (Gợi ý sửa): Đưa ra 2-3 lời khuyên ngắn gọn, thực tế nhất để học sinh có thể áp dụng ngay vào bài viết sau.
  `;

  try {
    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: 'OBJECT',
            properties: {
              general: { type: 'STRING', description: 'Nhận xét chung' },
              relevance: { type: 'STRING', description: 'Đúng vấn đề' },
              structure: { type: 'STRING', description: 'Ý và bố cục' },
              evidence: { type: 'STRING', description: 'Dẫn chứng' },
              expression: { type: 'STRING', description: 'Diễn đạt' },
              suggestions: { type: 'STRING', description: 'Gợi ý sửa' },
            },
            required: ['general', 'relevance', 'structure', 'evidence', 'expression', 'suggestions'],
          },
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to generate feedback');
    }

    const data = await response.json();
    const text = data.text;
    if (text) {
      return JSON.parse(text) as AIFeedback;
    }
    throw new Error('Empty response from AI');
  } catch (error) {
    console.error('Error generating feedback:', error);
    throw error;
  }
};
