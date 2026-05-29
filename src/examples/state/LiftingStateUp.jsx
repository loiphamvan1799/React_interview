import { useState } from "react";

/**
 * ⬆️ VÍ DỤ 6: Lifting State Up (Nâng state lên component cha)
 *
 * 📌 Giải thích:
 * - Khi 2 component con cần chia sẻ cùng 1 state → đưa state lên component CHA
 * - Component cha giữ state và truyền xuống cho component con qua props
 *
 * 🎯 Đầu ra:
 * - Cách SAI: mỗi component giữ state riêng → KHÔNG đồng bộ
 * - Cách ĐÚNG: state nâng lên cha → 2 ô input luôn đồng bộ
 */

// ❌ CÁCH SAI: Mỗi component tự giữ state riêng → không đồng bộ
function CelsiusSai() {
  // State riêng, không chia sẻ với component khác
  const [value, setValue] = useState("");
  return (
    <div className="temp-input">
      <label>🌡️ Celsius (°C):</label>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập °C..."
      />
    </div>
  );
}

function FahrenheitSai() {
  // State riêng, không liên kết với Celsius ở trên
  const [value, setValue] = useState("");
  return (
    <div className="temp-input">
      <label>🌡️ Fahrenheit (°F):</label>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập °F..."
      />
    </div>
  );
}

// ✅ CÁCH ĐÚNG: Component con nhận state từ cha qua props
function CelsiusInput({ temperature, onChangeTemp }) {
  return (
    <div className="temp-input">
      <label>🌡️ Celsius (°C):</label>
      <input
        type="number"
        value={temperature}
        onChange={(e) => onChangeTemp(e.target.value)}
        placeholder="Nhập °C..."
      />
    </div>
  );
}

function FahrenheitInput({ temperature, onChangeTemp }) {
  return (
    <div className="temp-input">
      <label>🌡️ Fahrenheit (°F):</label>
      <input
        type="number"
        value={temperature}
        onChange={(e) => onChangeTemp(e.target.value)}
        placeholder="Nhập °F..."
      />
    </div>
  );
}

// Component CHA
function LiftingStateUp() {
  // ✅ State chung: lưu giá trị Celsius (nguồn sự thật duy nhất)
  const [celsius, setCelsius] = useState("");

  // Hàm chuyển đổi
  const toFahrenheit = (c) => (c !== "" ? ((c * 9) / 5 + 32).toFixed(1) : "");
  const toCelsius = (f) => (f !== "" ? (((f - 32) * 5) / 9).toFixed(1) : "");

  const handleCelsiusChange = (value) => setCelsius(value);
  const handleFahrenheitChange = (value) => setCelsius(toCelsius(value));

  const fahrenheit = toFahrenheit(celsius);

  return (
    <div className="example-card">
      <h3>⬆️ Ví dụ 6: Lifting State Up</h3>

      {/* --- CÁCH SAI: Mỗi component giữ state riêng --- */}
      <div className="demo-section">
        <p className="label">
          ❌ Cách SAI: Mỗi component tự giữ state riêng
        </p>
        {/* 2 component hoàn toàn độc lập, nhập 1 ô không ảnh hưởng ô kia */}
        <CelsiusSai />
        <FahrenheitSai />
        <div
          className="result"
          style={{ background: "#ffebee", color: "#c62828" }}
        >
          <p>
            👆 Nhập vào 1 ô → ô kia <strong>KHÔNG</strong> tự cập nhật.
            Vì mỗi component giữ state riêng, không chia sẻ dữ liệu.
          </p>
        </div>
      </div>

      {/* --- CÁCH ĐÚNG: State nâng lên component cha --- */}
      <div className="demo-section">
        <p className="label">
          ✅ Cách ĐÚNG: State nâng lên component cha (Lifting State Up)
        </p>
        {/* Truyền state và callback xuống component con */}
        <CelsiusInput
          temperature={celsius}
          onChangeTemp={handleCelsiusChange}
        />
        <FahrenheitInput
          temperature={fahrenheit}
          onChangeTemp={handleFahrenheitChange}
        />

        {/* Hiển thị kết quả */}
        {celsius && (
          <div className="result">
            <p>
              🌡️ <strong>{celsius}°C</strong> = <strong>{fahrenheit}°F</strong>
            </p>
            {parseFloat(celsius) >= 100 && <p>🔥 Nước sôi!</p>}
            {parseFloat(celsius) <= 0 && <p>❄️ Nước đóng băng!</p>}
          </div>
        )}
      </div>

      {/* Giải thích */}
      <div className="explanation">
        <p>
          <strong>❌ SAI:</strong> Mỗi component tự khai báo{" "}
          <code>useState</code> riêng → 2 ô input hoạt động độc lập, không
          đồng bộ được.
        </p>
        <p>
          <strong>✅ ĐÚNG:</strong> Đưa state <code>celsius</code> lên component
          CHA, truyền xuống qua <code>props</code>. Cả 2 ô dùng chung 1 nguồn
          dữ liệu (single source of truth) → luôn đồng bộ.
        </p>
      </div>
    </div>
  );
}

export default LiftingStateUp;
