import { useState } from "react";

/**
 * ⚡ VÍ DỤ 2: State cập nhật bất đồng bộ (Asynchronous State Update)
 *
 * 📌 Giải thích:
 * - React KHÔNG cập nhật state ngay lập tức, mà gom nhiều lần cập nhật
 *   lại rồi render 1 lần duy nhất (gọi là "batching")
 * - Nếu gọi setState nhiều lần liên tiếp với cùng giá trị cũ → kết quả SAI
 * - Giải pháp: dùng callback function trong setState: setState(prev => prev + 1)
 *
 * 🎯 Đầu ra:
 * - Nút "Tăng 3 (SAI)" → chỉ tăng 1 (vì cả 3 lần đều dùng giá trị cũ)
 * - Nút "Tăng 3 (ĐÚNG)" → tăng đúng 3 (vì dùng callback, lấy giá trị mới nhất)
 */
function AsyncState() {
  const [count, setCount] = useState(0);

  // ❌ CÁCH SAI: Gọi setCount 3 lần nhưng cả 3 đều dùng giá trị "count" cũ
  // React sẽ gom (batch) lại → chỉ render 1 lần → kết quả chỉ +1
  const tangSai = () => {
    setCount(count + 1); // count = 0 → set 1
    setCount(count + 1); // count vẫn = 0 → set 1 (ghi đè lần trước)
    setCount(count + 1); // count vẫn = 0 → set 1 (ghi đè lần trước)
    // Kết quả cuối: count = 1 (chỉ tăng 1, không phải 3)
  };

  // ✅ CÁCH ĐÚNG: Dùng callback để lấy giá trị mới nhất (prev)
  // Mỗi lần gọi, "prev" là giá trị state mới nhất tại thời điểm đó
  const tangDung = () => {
    setCount((prev) => prev + 1); // prev = 0 → return 1
    setCount((prev) => prev + 1); // prev = 1 → return 2
    setCount((prev) => prev + 1); // prev = 2 → return 3
    // Kết quả cuối: count = 3 (tăng đúng 3)
  };

  return (
    <div className="example-card">
      <h3>⚡ Ví dụ 2: State bất đồng bộ (Batching)</h3>

      <p className="result">
        Giá trị hiện tại: <strong>{count}</strong>
      </p>

      <div className="btn-group">
        {/* Nút sai: gọi 3 lần nhưng chỉ tăng 1 */}
        <button onClick={tangSai} className="btn-danger">
          ❌ Tăng 3 (SAI)
        </button>

        {/* Nút đúng: gọi 3 lần và tăng đúng 3 */}
        <button onClick={tangDung} className="btn-success">
          ✅ Tăng 3 (ĐÚNG)
        </button>

        <button onClick={() => setCount(0)}>🔄 Reset</button>
      </div>

      {/* Giải thích chi tiết */}
      <div className="explanation">
        <p>
          <strong>❌ Cách SAI:</strong> <code>setCount(count + 1)</code> × 3 lần
          → chỉ tăng 1, vì <code>count</code> luôn là giá trị cũ trong cùng 1
          lần render.
        </p>
        <p>
          <strong>✅ Cách ĐÚNG:</strong>{" "}
          <code>setCount(prev =&gt; prev + 1)</code> × 3 lần → tăng đúng 3, vì{" "}
          <code>prev</code> luôn lấy giá trị mới nhất.
        </p>
      </div>
    </div>
  );
}

export default AsyncState;
