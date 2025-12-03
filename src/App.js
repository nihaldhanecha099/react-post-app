import React, { createContext, useState, useEffect, useContext } from "react";

const PostContext = createContext();

export default function App() {
  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f5f5f5;
        }

        .app-container {
          padding: 20px;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .card {
          background: white;
          border: 1px solid #ddd;
          border-radius: 6px;
          padding: 12px;
          position: relative;
        }

        .card button {
          position: absolute;
          top: 6px;
          right: 6px;
          border: none;
          background: none;
          font-size: 18px;
          cursor: pointer;
          color: red;
        }

        .pagination {
          margin-top: 20px;
          text-align: center;
        }

        .pagination button {
          margin: 4px;
          padding: 6px 12px;
          border: none;
          cursor: pointer;
          background: #ccc;
          border-radius: 4px;
        }

        .pagination button.active {
          background: black;
          color: white;
        }

        .loading {
          text-align: center;
          margin-top: 100px;
          font-size: 24px;
        }
      `}</style>

      <PostProvider>
        <Main />
      </PostProvider>
    </>
  );
}

function PostProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();

      setTimeout(() => {
        setPosts(data);
        setLoading(false);
      }, 5000);
    }
    load();
  }, []);

  return (
    <PostContext.Provider value={{ posts, setPosts, page, setPage, loading }}>
      {children}
    </PostContext.Provider>
  );
}

function Main() {
  const { posts, setPosts, page, setPage, loading } = useContext(PostContext);

  if (loading) return <h2 className="loading">Loading...</h2>;

  const start = (page - 1) * 6;
  const visible = posts.slice(start, start + 6);
  const totalPages = Math.ceil(posts.length / 6);

  const removeCard = (i) => {
    const updated = [...posts];
    updated.splice(start + i, 1);
    setPosts(updated);
  };

  return (
    <div className="app-container">
      {/* Cards */}
      <div className="cards">
        {visible.map((p, i) => (
          <div key={p.id} className="card">
            <button onClick={() => removeCard(i)}>✕</button>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={page === i + 1 ? "active" : ""}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}