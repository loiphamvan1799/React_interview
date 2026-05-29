import { useState } from "react";

/**
 * 🎛️ VÍ DỤ 5: Conditional Rendering với State (Render có điều kiện)
 *
 * 📌 Giải thích:
 * - State có thể dùng để kiểm soát HIỂN THỊ giao diện
 * - Có 3 cách render có điều kiện phổ biến
 * - LỖI PHỔ BIẾN: dùng && với số 0 → React render ra số "0" trên màn hình
 *
 * 🎯 Đầu ra:
 * - Cách SAI: dùng count && <Component /> khi count = 0 → hiện số "0"
 * - Cách ĐÚNG: dùng count > 0 && <Component /> → ẩn đúng cách
 */
function ConditionalState() {
  // State toggle hiện/ẩn nội dung
  const [isVisible, setIsVisible] = useState(false);

  // State chuyển đổi theme
  const [isDark, setIsDark] = useState(false);

  // State cho lỗi phổ biến với && và số 0
  const [items, setItems] = useState([]);

  return (
    <div className="example-card">
      <h3>🎛️ Ví dụ 5: Render có điều kiện (Conditional Rendering)</h3>

      {/* --- Cách 1: Dùng && (hiện/ẩn) --- */}
      <div className="demo-section">
        <p className="label">Cách 1: Dùng && (hiện/ẩn nội dung)</p>
        <button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? "🙈 Ẩn đi" : "👀 Hiện ra"}
        </button>
        {/* Nếu isVisible = true → hiện nội dung bên dưới */}
        {isVisible && (
          <div className="toggle-content">
            🎉 Nội dung bí mật đây! State <code>isVisible</code> đang là{" "}
            <strong>true</strong>
          </div>
        )}
      </div>

      {/* --- Cách 2: Dùng toán tử 3 ngôi (chuyển đổi) --- */}
      <div className="demo-section">
        <p className="label">Cách 2: Toán tử 3 ngôi (chuyển theme)</p>
        <div
          className="theme-box"
          style={{
            background: isDark ? "#1a1a2e" : "#ffffff",
            color: isDark ? "#e0e0e0" : "#333333",
          }}
        >
          <p>{isDark ? "🌙 Chế độ tối" : "☀️ Chế độ sáng"}</p>
          <button onClick={() => setIsDark(!isDark)}>
            Chuyển sang {isDark ? "☀️ Sáng" : "🌙 Tối"}
          </button>
        </div>
      </div>

      {/* --- LỖI PHỔ BIẾN: && với số 0 --- */}
      <div className="demo-section">
        <p className="label">⚠️ Lỗi phổ biến: Dùng && với số 0</p>

        <p style={{ marginBottom: 8, fontSize: "0.9rem" }}>
          Số lượng items: <strong>{items.length}</strong>
        </p>

        {/* ❌ SAI: items.length && <...> 
            Khi items.length = 0 → 0 là falsy NHƯNG React render số "0" ra màn hình */}
        <div
          className="result"
          style={{ background: "#ffebee", color: "#c62828" }}
        >
          <p>
            <strong>❌ SAI:</strong> <code>{"items.length && <p>...</p>"}</code>
          </p>
          <p>
            Kết quả khi length = 0:「
            {/* Đây là lỗi thật → số 0 sẽ hiện ra trên màn hình */}
            {items.length && <span>Có {items.length} items</span>}
            」← Thấy số "0" hiện ra!
          </p>
        </div>

        {/* ✅ ĐÚNG: Dùng items.length > 0 && <...>
            0 > 0 = false → React KHÔNG render gì → đúng như mong muốn */}
        <div className="result">
          <p>
            <strong>✅ ĐÚNG:</strong>{" "}
            <code>{"items.length > 0 && <p>...</p>"}</code>
          </p>
          <p>
            Kết quả khi length = 0:「
            {items.length > 0 && <span>Có {items.length} items</span>}
            」← Không hiện gì, đúng!
          </p>
        </div>

        <div className="btn-group">
          <button onClick={() => setItems([...items, `Item ${items.length + 1}`])}>
            ➕ Thêm item
          </button>
          <button onClick={() => setItems([])} className="btn-danger">
            🗑️ Xóa hết
          </button>
        </div>
      </div>

      {/* Giải thích */}
      <div className="explanation">
        <p>
          <strong>❌ Lỗi:</strong> <code>0 && {"<Component />"}</code> → React
          render số <strong>"0"</strong> ra màn hình vì 0 là giá trị falsy nhưng
          KHÔNG phải <code>false</code>, <code>null</code>, hay{" "}
          <code>undefined</code>.
        </p>
        <p>
          <strong>✅ Sửa:</strong> Dùng <code>{"length > 0 &&"}</code> hoặc{" "}
          <code>{"Boolean(length) &&"}</code> hoặc toán tử 3 ngôi{" "}
          <code>{"length ? <A/> : null"}</code>.
        </p>
      </div>
    </div>
  );
}

export default ConditionalState;
