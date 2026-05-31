import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #12121a;
    --card: #1a1a26;
    --border: #2a2a3a;
    --accent: #7c6dff;
    --accent2: #ff6d6d;
    --accent3: #6dffb8;
    --text: #e8e8f0;
    --muted: #6e6e8a;
    --input-bg: #0f0f1a;
  }

  body { background: var(--bg); font-family: 'DM Mono', monospace; color: var(--text); }

  .app {
    min-height: 100vh;
    background: var(--bg);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 48px 24px;
    position: relative;
    overflow: hidden;
  }

  .app::before {
    content: '';
    position: fixed;
    top: -200px; left: -200px;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(124,109,255,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .app::after {
    content: '';
    position: fixed;
    bottom: -200px; right: -200px;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(109,255,184,0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .header { text-align: center; margin-bottom: 48px; }

  .header-tag {
    font-size: 11px;
    letter-spacing: 0.2em;
    color: var(--accent3);
    text-transform: uppercase;
    margin-bottom: 12px;
    opacity: 0.8;
  }

  h1 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(32px, 5vw, 52px);
    font-weight: 800;
    letter-spacing: -0.03em;
    background: linear-gradient(135deg, #e8e8f0 30%, var(--accent) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    line-height: 1.1;
    margin-bottom: 8px;
  }

  .subtitle { font-size: 13px; color: var(--muted); letter-spacing: 0.05em; }

  .lookup-panel {
    width: 100%;
    max-width: 520px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 32px;
    margin-bottom: 32px;
    position: relative;
    overflow: hidden;
  }

  .lookup-panel::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--accent), transparent);
    opacity: 0.5;
  }

  .input-label {
    font-size: 11px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 10px;
    display: block;
  }

  .input-row { display: flex; gap: 12px; align-items: stretch; }

  .pincode-input {
    flex: 1;
    background: var(--input-bg);
    border: 1px solid var(--border);
    border-radius: 10px;
    color: var(--text);
    font-family: 'Syne', sans-serif;
    font-size: 20px;
    font-weight: 700;
    letter-spacing: 0.15em;
    padding: 14px 18px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .pincode-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(124,109,255,0.12);
  }

  .pincode-input::placeholder {
    color: var(--muted);
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 0.05em;
  }

  .lookup-btn {
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: 10px;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 14px 22px;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s, box-shadow 0.2s;
    white-space: nowrap;
  }

  .lookup-btn:hover:not(:disabled) {
    background: #9080ff;
    box-shadow: 0 4px 20px rgba(124,109,255,0.35);
    transform: translateY(-1px);
  }

  .lookup-btn:active:not(:disabled) { transform: translateY(0); }
  .lookup-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .error-msg {
    margin-top: 16px;
    background: rgba(255,109,109,0.08);
    border: 1px solid rgba(255,109,109,0.25);
    border-radius: 8px;
    padding: 12px 16px;
    font-size: 12px;
    color: var(--accent2);
    letter-spacing: 0.03em;
  }

  .results-panel { width: 100%; max-width: 900px; animation: fadeUp 0.4s ease; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .results-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 12px;
  }

  .pincode-badge {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 22px;
    letter-spacing: -0.02em;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .badge-pin {
    font-size: 11px;
    background: rgba(124,109,255,0.15);
    color: var(--accent);
    border: 1px solid rgba(124,109,255,0.3);
    border-radius: 6px;
    padding: 3px 8px;
    letter-spacing: 0.1em;
    font-weight: 500;
  }

  .count-tag { font-size: 12px; color: var(--muted); letter-spacing: 0.05em; }

  .filter-wrap { position: relative; margin-bottom: 24px; }

  .filter-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
    font-size: 14px;
    pointer-events: none;
  }

  .filter-input {
    width: 100%;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: 13px;
    padding: 13px 16px 13px 40px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    letter-spacing: 0.03em;
  }

  .filter-input:focus {
    border-color: var(--accent3);
    box-shadow: 0 0 0 3px rgba(109,255,184,0.08);
  }

  .filter-input::placeholder { color: var(--muted); }

  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 14px;
  }

  .post-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 22px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
    animation: cardIn 0.3s ease both;
  }

  .post-card:hover {
    border-color: rgba(124,109,255,0.4);
    transform: translateY(-3px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  }

  @keyframes cardIn {
    from { opacity: 0; transform: scale(0.96); }
    to { opacity: 1; transform: scale(1); }
  }

  .post-card::after {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 60px; height: 60px;
    background: radial-gradient(circle, rgba(124,109,255,0.08) 0%, transparent 70%);
  }

  .card-name {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 15px;
    margin-bottom: 14px;
    color: var(--text);
    line-height: 1.3;
    padding-right: 20px;
  }

  .card-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 8px;
    font-size: 11px;
    gap: 8px;
  }

  .card-row:last-child { margin-bottom: 0; }

  .row-label {
    color: var(--muted);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    flex-shrink: 0;
  }

  .row-value { color: var(--text); text-align: right; font-size: 12px; opacity: 0.9; }

  .divider { border: none; border-top: 1px solid var(--border); margin: 14px 0; }

  .delivery-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11px;
  }

  .dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent3);
    box-shadow: 0 0 6px var(--accent3);
    flex-shrink: 0;
  }

  .dot.inactive { background: var(--muted); box-shadow: none; }

  .empty-state { text-align: center; padding: 60px 20px; color: var(--muted); }
  .empty-icon { font-size: 40px; margin-bottom: 16px; opacity: 0.4; }
  .empty-title {
    font-family: 'Syne', sans-serif;
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 8px;
    color: var(--text);
    opacity: 0.5;
  }
  .empty-sub { font-size: 12px; letter-spacing: 0.05em; }

  .loader-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 60px 0;
  }

  .loader {
    width: 40px; height: 40px;
    border: 2px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .loader-text {
    font-size: 12px;
    color: var(--muted);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    animation: pulse 1.2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 1; }
  }
`;

// ─── Use the official India Post API via allorigins.win CORS proxy ───────────
// allorigins proxies the request server-side so SSL + CORS both get bypassed
const fetchPincodeData = async (pincode) => {
  const targetUrl = `https://api.postalpincode.in/pincode/${pincode}`;
  const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`;

  const res = await fetch(proxyUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const wrapper = await res.json();
  // allorigins wraps the actual response in wrapper.contents (a string)
  const data = JSON.parse(wrapper.contents);
  return data;
};

export default function PincodeLookup() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState(null);
  const [filtered, setFiltered] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resultPin, setResultPin] = useState("");

  useEffect(() => {
    if (!data) return;
    if (!filter.trim()) {
      setFiltered(data);
    } else {
      setFiltered(
        data.filter((p) =>
          p.Name.toLowerCase().includes(filter.toLowerCase())
        )
      );
    }
  }, [filter, data]);

  const handleLookup = async () => {
    const trimmed = pincode.trim();
    if (!/^\d{6}$/.test(trimmed)) {
      setError("⚠ Please enter a valid 6-digit pincode.");
      setData(null);
      return;
    }
    setError("");
    setData(null);
    setFilter("");
    setLoading(true);
    try {
      const json = await fetchPincodeData(trimmed);
      const result = json[0];
      if (result.Status === "Error" || result.Status === "404") {
        setError(`✕ ${result.Message || "No data found for this pincode."}`);
      } else if (!result.PostOffice || result.PostOffice.length === 0) {
        setError("No post offices found for this pincode.");
      } else {
        setData(result.PostOffice);
        setFiltered(result.PostOffice);
        setResultPin(trimmed);
      }
    } catch (e) {
      setError("✕ Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleLookup();
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        <div className="header">
          <div className="header-tag">India Postal</div>
          <h1>Pincode Lookup</h1>
          <div className="subtitle">// instant post office intelligence</div>
        </div>

        <div className="lookup-panel">
          <label className="input-label">Enter Pincode</label>
          <div className="input-row">
            <input
              className="pincode-input"
              type="text"
              maxLength={6}
              placeholder="e.g. 400097"
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value.replace(/\D/g, ""));
                setError("");
              }}
              onKeyDown={handleKeyDown}
            />
            <button
              className="lookup-btn"
              onClick={handleLookup}
              disabled={loading}
            >
              {loading ? "..." : "Lookup"}
            </button>
          </div>
          {error && <div className="error-msg">{error}</div>}
        </div>

        {loading && (
          <div className="loader-wrap">
            <div className="loader" />
            <div className="loader-text">Fetching data</div>
          </div>
        )}

        {!loading && data && (
          <div className="results-panel">
            <div className="results-header">
              <div className="pincode-badge">
                <span className="badge-pin">PIN</span>
                {resultPin}
              </div>
              <div className="count-tag">
                {filtered.length} / {data.length} offices
              </div>
            </div>

            <div className="filter-wrap">
              <span className="filter-icon">⌕</span>
              <input
                className="filter-input"
                type="text"
                placeholder="Filter by post office name..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">◎</div>
                <div className="empty-title">No results</div>
                <div className="empty-sub">Couldn't find the postal data you're looking for…</div>
              </div>
            ) : (
              <div className="cards-grid">
                {filtered.map((office, i) => (
                  <div
                    key={`${office.Name}-${i}`}
                    className="post-card"
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    <div className="card-name">{office.Name}</div>
                    <hr className="divider" />
                    <div className="card-row">
                      <span className="row-label">Pincode</span>
                      <span className="row-value">{office.Pincode}</span>
                    </div>
                    <div className="card-row">
                      <span className="row-label">Branch</span>
                      <span className="row-value">{office.BranchType}</span>
                    </div>
                    <div className="card-row">
                      <span className="row-label">District</span>
                      <span className="row-value">{office.District}</span>
                    </div>
                    <div className="card-row">
                      <span className="row-label">State</span>
                      <span className="row-value">{office.State}</span>
                    </div>
                    <div className="card-row">
                      <span className="row-label">Delivery</span>
                      <span className="row-value">
                        <span className="delivery-badge">
                          <span className={`dot${office.DeliveryStatus === "Delivery" ? "" : " inactive"}`} />
                          {office.DeliveryStatus}
                        </span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}