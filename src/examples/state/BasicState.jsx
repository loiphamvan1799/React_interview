import { useState } from "react";

/**
 * ✅ VÍ DỤ 1: State cơ bản (Basic State)
 *
 * 📌 Giải thích:
 * - useState là hook giúp component "nhớ" được dữ liệu
 * - Khi state thay đổi → component tự động render lại (cập nhật giao diện)
 * - Cú pháp: const [giáTrị, hàmCậpNhật] = useState(giáTrịBanĐầu)
 *
 * 🎯 Đầu ra:
 * - Một bộ đếm (counter) tăng/giảm khi bấm nút
 * - Một ô input thay đổi text hiển thị theo thời gian thực
 */
function BasicState() {
  // Khai báo state "count" với giá trị ban đầu là 0
  // setCount là hàm dùng để cập nhật giá trị count
  const [count, setCount] = useState(0);

  // Khai báo state "name" với giá trị ban đầu là chuỗi rỗng
  const [name, setName] = useState("");

  return (
    <div className="example-card">
      <h3>✅ Ví dụ 1: State cơ bản</h3>

      {/* --- Phần đếm số --- */}
      <div className="demo-section">
        <p className="label">Bộ đếm:</p>
        {/* Hiển thị giá trị hiện tại của count */}
        <p className="result">Số đếm hiện tại: <strong>{count}</strong></p>
        <div className="btn-group">
          {/* Khi bấm nút → gọi setCount để cập nhật state */}
          <button onClick={() => setCount(count - 1)}>➖ Giảm</button>
          <button onClick={() => setCount(0)}>🔄 Reset</button>
          <button onClick={() => setCount(count + 1)}>➕ Tăng</button>
        </div>
      </div>

      {/* --- Phần nhập tên --- */}
      <div className="demo-section">
        <p className="label">Nhập tên của bạn:</p>
        <input
          type="text"
          value={name}
          placeholder="Gõ tên vào đây..."
          // Mỗi khi gõ → cập nhật state "name" = giá trị mới trong ô input
          onChange={(e) => setName(e.target.value)}
        />
        {/* Hiển thị kết quả theo thời gian thực */}
        <p className="result">
          Xin chào: <strong>{name || "..."}</strong>
        </p>
      </div>
    </div>
  );
}

export default BasicState;
