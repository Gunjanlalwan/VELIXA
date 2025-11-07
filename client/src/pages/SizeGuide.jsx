import React from "react";

const SizeGuide = () => {
  return (
    <section style={{ padding: "60px 20px", background: "#f9f9f9" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "42px",
            fontWeight: "700",
            marginBottom: "40px",
          }}
        >
          Size Guide
        </h2>

        <p
          style={{
            fontSize: "16px",
            color: "#555",
            lineHeight: "1.6",
            marginBottom: "30px",
            textAlign: "center",
          }}
        >
          Find your perfect fit by referring to the charts below. All measurements are in inches.
          If you're in between sizes, we recommend sizing up for comfort.
        </p>

        <div style={{ marginBottom: "50px" }}>
          <h3
            style={{
              fontSize: "24px",
              fontWeight: "600",
              marginBottom: "15px",
            }}
          >
            Women’s Clothing
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#eee" }}>
                  <th style={th}>Size</th>
                  <th style={th}>Bust</th>
                  <th style={th}>Waist</th>
                  <th style={th}>Hips</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["XS", "30 - 32", "23 - 25", "33 - 35"],
                  ["S", "32 - 34", "25 - 27", "35 - 37"],
                  ["M", "34 - 36", "27 - 29", "37 - 39"],
                  ["L", "36 - 38", "29 - 31", "39 - 41"],
                  ["XL", "38 - 40", "31 - 33", "41 - 43"],
                ].map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j} style={td}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Men’s Size Chart */}
        <div>
          <h3
            style={{
              fontSize: "24px",
              fontWeight: "600",
              marginBottom: "15px",
            }}
          >
            Men’s Clothing
          </h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#eee" }}>
                  <th style={th}>Size</th>
                  <th style={th}>Chest</th>
                  <th style={th}>Waist</th>
                  <th style={th}>Hip</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["S", "34 - 36", "28 - 30", "34 - 36"],
                  ["M", "38 - 40", "32 - 34", "38 - 40"],
                  ["L", "42 - 44", "36 - 38", "42 - 44"],
                  ["XL", "46 - 48", "40 - 42", "46 - 48"],
                  ["XXL", "50 - 52", "44 - 46", "50 - 52"],
                ].map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j} style={td}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

const th = {
  padding: "12px 16px",
  textAlign: "left",
  fontWeight: "600",
  borderBottom: "2px solid #ccc",
  fontSize: "16px",
};

const td = {
  padding: "12px 16px",
  borderBottom: "1px solid #eee",
  fontSize: "15px",
  color: "#333",
};

export default SizeGuide;
