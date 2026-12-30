// ===== Cấu hình site =====
// Phần lớn nội dung được sửa qua trang /admin (lưu trong thư mục src/data).
export type Lang = 'en' | 'vi';

export const site = {
  title: 'Vy-Ha T. Huynh (Huỳnh Thị Vy Hạ)',
  description:
    'Vy-Ha T. Huynh (Huỳnh Thị Vy Hạ), Lac Hong University. Research on tourism recommender systems, knowledge graphs and Vietnamese NLP.',
  author: '',
  sameAs: [] as string[],
  locale: 'en',
  /** Ngôn ngữ mặc định: en hoặc vi */
  defaultLang: 'vi' as Lang,
  /** Mã xác minh Google Search Console (chỉ phần content="...") */
  googleVerification: '',
};
