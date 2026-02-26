import './App.css';
import Navbar from './Navbar';
import Footer from './Footer';
import React, { useEffect, useState } from 'react';
import './logo.png';
function App() {
  const [field, setField] = useState('');
  const [mode, setMode] = useState("latest"); // latest or everything
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [news, setNews] = useState([]);

   const apiKey = process.env.REACT_APP_API_KEY;
  const baseUrl = process.env.REACT_APP_BASE_URL;

  const search = async () => {
    setLoading(true);
    setError(null);

    let url = "";

    if (mode === "latest") {
      url = `${baseUrl}/top-headlines?country=us&pageSize=6&apiKey=${apiKey}`;
      if (field.trim() === "") {
        setLoading(false);
        return;
      }
      url = `https://newsapi.org/v2/everything?q=${field}&sortBy=publishedAt&pageSize=6&apiKey=${apiKey}`;
    }

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch news " + response.status);
      }

      //
      const text = await response.text();
let data;
try {
  data = JSON.parse(text);
} catch {
  throw new Error("Invalid API response. Check your API key.");
}
//const data = await response.json(); // ✅ FIXED
      setNews(data.articles || []);
    } catch (err) {
      setError(err.message);
      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  // Auto fetch latest news
  useEffect(() => {
    if (mode === "latest") {
      search();
    }
  }, [mode]);

  return (
    <div>
      <Navbar />

      <div className="box">
        <div className="gg">News App : Connect you with world.</div>

        {/* Buttons */}
        <div style={{ marginTop: "15px"  }}>
          <button onClick={() => setMode("latest")}>Latest</button>
          <button
            onClick={() => setMode("everything")}
            style={{ marginLeft: "10px" }}
          >
            Search
          </button>
        </div>

        {/* Search Box */}
        {mode === "everything" && (
          <div style={{ marginTop: "15px" }}>
            <input
              type="text"
              placeholder="Search news..."
              value={field}
              onChange={(e) => setField(e.target.value)}
            />
            <button onClick={search} style={{ marginLeft: "10px" }}>
              Result
            </button>
          </div>
        )}

        {/* Loading */}
        {loading && <div className="spinner"></div>}

        {/* Error */}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {/* News List */}
        {news && news.length > 0 && (
          <div className="news-card">
            {news.map((item, index) => (
              <div key={index} className="news-item">
                <img
                  src={item.urlToImage || "https://via.placeholder.com/150"}
                  alt={item.title}
                />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a className='read' href={item.url} target="_blank" rel="noopener noreferrer">
                  Read more
                  
                </a>
              </div>
            ))}
          </div>
        )}

        {/* No News */}
        {!loading && news.length === 0 && (
          <p className="gg">No news found.</p>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App;