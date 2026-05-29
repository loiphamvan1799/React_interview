import { useState } from "react";

/**
 * 🔒 VÍ DỤ 3: Tính bất biến (Immutability)
 *
 * 📌 Giải thích:
 * - Trong React, KHÔNG ĐƯỢC thay đổi trực tiếp giá trị state (mutate)
 * - Phải tạo bản sao mới rồi cập nhật bản sao đó (immutable update)
 * - Lý do: React so sánh tham chiếu (reference) để biết có cần render lại không
 *   → Nếu thay đổi trực tiếp, tham chiếu không đổi → React không render lại
 *
 * 🎯 Đầu ra:
 * - Nút "SAI": thay đổi trực tiếp → giao diện KHÔNG cập nhật
 * - Nút "ĐÚNG": tạo bản sao mới → giao diện CẬP NHẬT đúng
 */
function ImmutableState() {
  // --- Ví dụ với MẢNG (Array) ---
  const [fruits, setFruits] = useState(["🍎 Táo", "🍌 Chuối", "🍊 Cam"]);

  // ❌ SAI: Dùng .push() thay đổi trực tiếp mảng gốc
  // React thấy tham chiếu vẫn giống cũ → KHÔNG render lại → UI không đổi
  const themTraiCaySai = () => {
    fruits.push("🍇 Nho");   // Mutate trực tiếp mảng gốc
    setFruits(fruits);        // Truyền cùng tham chiếu cũ → React bỏ qua!
    // Kết quả: dữ liệu đã thay đổi nhưng giao diện KHÔNG cập nhật
  };

  // ✅ ĐÚNG: Dùng spread operator tạo mảng MỚI
  // Tham chiếu mới → React biết state thay đổi → render lại
  const themTraiCayDung = () => {
    setFruits([...fruits, "🍇 Nho"]);  // Tạo mảng mới
    // Kết quả: giao diện CẬP NHẬT đúng
  };

  // --- Ví dụ với OBJECT ---
  const [user, setUser] = useState({
    name: "Nguyễn Văn A",
    age: 25,
    city: "Hà Nội",
  });

  // ❌ SAI: Gán trực tiếp thuộc tính của object
  const tangTuoiSai = () => {
    user.age = user.age + 1;  // Thay đổi trực tiếp object → React KHÔNG render lại!
    setUser(user);            // Tham chiếu vẫn giống cũ → React bỏ qua
  };

  // ✅ ĐÚNG: Tạo object mới bằng spread operator
  const tangTuoiDung = () => {
    // Spread (...user) copy tất cả thuộc tính cũ
    // Rồi ghi đè thuộc tính "age" bằng giá trị mới
    setUser({ ...user, age: user.age + 1 });
  };

  // Reset dữ liệu về ban đầu
  const resetAll = () => {
    setFruits(["🍎 Táo", "🍌 Chuối", "🍊 Cam"]);
    setUser({ name: "Nguyễn Văn A", age: 25, city: "Hà Nội" });
  };

  return (
    <div className="example-card">
      <h3>🔒 Ví dụ 3: Tính bất biến (Immutability)</h3>

      {/* --- Phần mảng: Danh sách trái cây --- */}
      <div className="demo-section">
        <p className="label">📋 Danh sách trái cây (Mảng):</p>
        <ul className="fruit-list">
          {fruits.map((fruit, index) => (
            <li key={index}>{fruit}</li>
          ))}
        </ul>

        <div className="btn-group">
          {/* Nút SAI: push trực tiếp → UI không đổi */}
          <button onClick={themTraiCaySai} className="btn-danger">
            ❌ Thêm Nho (SAI - push)
          </button>
          {/* Nút ĐÚNG: spread tạo mảng mới → UI cập nhật */}
          <button onClick={themTraiCayDung} className="btn-success">
            ✅ Thêm Nho (ĐÚNG - spread)
          </button>
        </div>
      </div>

      {/* --- Phần object: Thông tin user --- */}
      <div className="demo-section">
        <p className="label">👤 Thông tin người dùng (Object):</p>
        <div className="user-info">
          <p>Tên: <strong>{user.name}</strong></p>
          <p>Tuổi: <strong>{user.age}</strong></p>
          <p>Thành phố: <strong>{user.city}</strong></p>
        </div>
        <div className="btn-group">
          {/* Nút SAI: gán trực tiếp → UI không đổi */}
          <button onClick={tangTuoiSai} className="btn-danger">
            ❌ Tăng tuổi (SAI - gán trực tiếp)
          </button>
          {/* Nút ĐÚNG: spread tạo object mới → UI cập nhật */}
          <button onClick={tangTuoiDung} className="btn-success">
            ✅ Tăng tuổi (ĐÚNG - spread)
          </button>
        </div>
      </div>

      {/* Nút reset */}
      <div className="btn-group">
        <button onClick={resetAll}>🔄 Reset tất cả</button>
      </div>

      {/* Giải thích */}
      <div className="explanation">
        <p>
          <strong>❌ Cách SAI:</strong> <code>fruits.push()</code> hoặc{" "}
          <code>user.age = ...</code> thay đổi trực tiếp dữ liệu gốc.
          React so sánh tham chiếu (reference) → thấy giống cũ → <strong>KHÔNG render lại</strong>.
        </p>
        <p>
          <strong>✅ Cách ĐÚNG:</strong> <code>[...fruits, newItem]</code> hoặc{" "}
          <code>{"{ ...user, age: newAge }"}</code> tạo bản sao mới.
          Tham chiếu mới → React biết state đã thay đổi → <strong>render lại UI</strong>.
        </p>
      </div>
    </div>
  );
}

export default ImmutableState;
