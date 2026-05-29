import { useState } from "react";

/**
 * 🔀 VÍ DỤ 4: Nhiều State trong một Component
 *
 * 📌 Giải thích:
 * - Một component có thể dùng nhiều useState cùng lúc
 * - Nên TÁCH state riêng khi các giá trị KHÔNG liên quan đến nhau
 * - Nên GỘP state vào 1 object khi chúng luôn thay đổi cùng nhau
 *
 * 🎯 Đầu ra:
 * - Cách SAI: Gộp tất cả vào 1 object → mất dữ liệu khi quên spread
 * - Cách ĐÚNG: Tách riêng từng state → cập nhật độc lập, an toàn
 */
function MultipleState() {
  // ❌ CÁCH SAI: Gộp tất cả vào 1 object state
  // Vấn đề: khi cập nhật 1 trường mà QUÊN spread → mất các trường còn lại
  const [formSai, setFormSai] = useState({
    name: "",
    email: "",
  });

  // Hàm cập nhật SAI: chỉ set 1 trường → MẤT trường còn lại
  const updateNameSai = (value) => {
    // Quên ...formSai → object mới chỉ có "name", mất "email"!
    setFormSai({ name: value });
  };

  const updateEmailSai = (value) => {
    // Quên ...formSai → object mới chỉ có "email", mất "name"!
    setFormSai({ email: value });
  };

  // ✅ CÁCH ĐÚNG: Tách riêng từng state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isAgreed, setIsAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Xử lý khi bấm "Đăng ký"
  const handleSubmit = () => {
    if (!name || !email || !isAgreed) {
      alert("Vui lòng điền đầy đủ thông tin và đồng ý điều khoản!");
      return;
    }
    setSubmitted(true);
  };

  // Xử lý khi bấm "Reset"
  const handleReset = () => {
    setName("");
    setEmail("");
    setIsAgreed(false);
    setSubmitted(false);
    setFormSai({ name: "", email: "" });
  };

  return (
    <div className="example-card">
      <h3>🔀 Ví dụ 4: Nhiều State trong một Component</h3>

      {/* --- PHẦN SAI: Gộp state nhưng quên spread --- */}
      <div className="demo-section">
        <p className="label">
          ❌ Cách SAI: Gộp state vào object nhưng quên spread khi cập nhật
        </p>
        <div className="form-group">
          <label>👤 Họ tên:</label>
          <input
            type="text"
            value={formSai.name || ""}
            placeholder="Gõ tên rồi chuyển sang email..."
            onChange={(e) => updateNameSai(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>📧 Email:</label>
          <input
            type="email"
            value={formSai.email || ""}
            placeholder="Gõ email → tên ở trên sẽ biến mất!"
            onChange={(e) => updateEmailSai(e.target.value)}
          />
        </div>
        <div className="result" style={{ background: "#ffebee", color: "#c62828" }}>
          <p>
            State hiện tại: <code>{JSON.stringify(formSai)}</code>
          </p>
          <p>👆 Gõ tên rồi gõ email → tên bị mất vì quên <code>...spread</code></p>
        </div>
      </div>

      {/* --- PHẦN ĐÚNG: Tách riêng từng state --- */}
      <div className="demo-section">
        <p className="label">✅ Cách ĐÚNG: Tách riêng từng state độc lập</p>

        {!submitted ? (
          <>
            <div className="form-group">
              <label>👤 Họ tên:</label>
              <input
                type="text"
                value={name}
                placeholder="Nhập họ tên..."
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>📧 Email:</label>
              <input
                type="email"
                value={email}
                placeholder="Nhập email..."
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={isAgreed}
                  onChange={(e) => setIsAgreed(e.target.checked)}
                />
                Tôi đồng ý với điều khoản sử dụng
              </label>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!name || !email || !isAgreed}
            >
              📝 Đăng ký
            </button>
          </>
        ) : (
          <div className="success-message">
            <p>🎉 Đăng ký thành công!</p>
            <p>
              Họ tên: <strong>{name}</strong>
            </p>
            <p>
              Email: <strong>{email}</strong>
            </p>
          </div>
        )}
      </div>

      <div className="btn-group">
        <button onClick={handleReset}>🔄 Reset tất cả</button>
      </div>

      {/* Giải thích */}
      <div className="explanation">
        <p>
          <strong>❌ SAI:</strong> <code>setForm({"{ name: value }"})</code> →
          quên spread, mất các trường khác.
        </p>
        <p>
          <strong>✅ ĐÚNG:</strong> Tách riêng <code>name</code>,{" "}
          <code>email</code>, <code>isAgreed</code> → cập nhật độc lập,
          không ảnh hưởng lẫn nhau.
        </p>
      </div>
    </div>
  );
}

export default MultipleState;
