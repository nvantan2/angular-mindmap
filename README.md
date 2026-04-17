# 🚀 Angular Interactive Mindmap (Pro Max Edition)

Bản đồ tư duy tương tác hiện đại về kiến trúc và các khái niệm cốt lõi của Angular, được tích hợp trí tuệ nhân tạo Gemini để giải đáp thắc mắc thời gian thực.

![Preview](./assets/background.png)

## ✨ Tính năng nổi bật (Pro Max Features)

- **Giao diện Glassmorphism**: Thiết kế hiệu ứng kính mờ (glassmorphism) sang trọng với giao diện tối (Dark Mode).
- **Trải nghiệm mượt mà**: Hiệu ứng chuyển cảnh, hover lift, và modal portal hiện đại.
- **Tích hợp Gemini AI**: Trực tiếp hỏi đáp về các khái niệm Angular, xem ví dụ code nâng cao và so sánh các kiến trúc ngay trong ứng dụng.
- **Tìm kiếm thông minh**: Lọc nhanh các khái niệm theo từ khóa với hiệu ứng spotlight.
- **Mobile Responsive**: Hiển thị hoàn hảo trên mọi thiết bị từ điện thoại đến màn hình siêu rộng.

## 🛠 Công nghệ sử dụng

- **Frontend**: Vanilla HTML5, CSS3 (Custom Properties, Grid, Flexbox), JavaScript (ES6+).
- **Backend**: Node.js, Express.js.
- **AI**: Google Gemini AI (@google/generative-ai).
- **Design**: Google Fonts (Outfit, Inter), Lucide-styled SVG Icons.

## 📦 Cài đặt & Chạy ứng dụng

### 1. Yêu cầu hệ thống

- Đã cài đặt [Node.js](https://nodejs.org/) (phiên bản 18 trở lên).

### 2. Các bước thực hiện

1. **Clone project** hoặc tải mã nguồn về máy.
2. **Cài đặt dependencies**:
   ```bash
   npm install
   ```
3. **Cấu hình API Key**:
   - Copy file `.env.example` thành `.env`.
   - Lấy Gemini API Key tại [Google AI Studio](https://aistudio.google.com/app/apikey).
   - Dán key vào file `.env`: `GEMINI_API_KEY=AIzaSy...`
4. **Chạy ứng dụng**:
   ```bash
   npm start
   ```
5. **Truy cập**: Mở trình duyệt tại [http://localhost:3000](http://localhost:3000).

## 🚀 Deployment

Dự án đã sẵn sàng để deploy lên **Vercel** hoặc **Render**:

- Đã có file cấu hình `vercel.json`.
- Hỗ trợ biến môi trường `GEMINI_API_KEY` trên server.

---

Cảm ơn bạn đã sử dụng **Angular Mindmap**! Chúc bạn học tập hiệu quả. 🎯
