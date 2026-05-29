import {
  BasicState,
  AsyncState,
  ImmutableState,
  MultipleState,
  ConditionalState,
  LiftingStateUp,
} from "./examples/state";
import "./App.css";

/**
 * 🏠 Component chính - Trang học ReactJS cho Fresher
 *
 * Hiển thị tất cả các ví dụ từ trên xuống dưới,
 * mỗi ví dụ là 1 phần (section) riêng biệt
 */
function App() {
  return (
    <div className="app">
      {/* --- Header --- */}
      <header className="app-header">
        <h1>⚛️ Học ReactJS cơ bản</h1>
        <p className="subtitle">
          Tổng hợp ví dụ dành cho Fresher — dễ hiểu, có giải thích tiếng Việt
        </p>
      </header>

      {/* --- Nội dung chính --- */}
      <main className="app-main">
        {/* ========== PHẦN 1: STATE ========== */}
        <section className="topic-section">
          <div className="topic-header">
            <h2>📦 Phần 1: State (Trạng thái)</h2>
            <p className="topic-desc">
              State là dữ liệu riêng của component. Khi state thay đổi, React
              tự động cập nhật giao diện (re-render).
            </p>
          </div>

          {/* Danh sách các ví dụ, mỗi ví dụ là 1 card */}
          <div className="examples-list">
            <BasicState />
            <AsyncState />
            <ImmutableState />
            <MultipleState />
            <ConditionalState />
            <LiftingStateUp />
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="app-footer">
        <p>
          🎓 ReactJS Interview — Học qua ví dụ thực tế | Made with ❤️
        </p>
      </footer>
    </div>
  );
}

export default App;
