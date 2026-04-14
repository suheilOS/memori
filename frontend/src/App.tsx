import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState<{
    message: string;
    timestamp: string;
  } | null>(null);

  useEffect(() => {
    // fetch '/api/hello' and Vite proxy handles the rest
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div>
      <h1>Memori App</h1>
      <div>
        <h3>Backend Response:</h3>
        {data ? (
          <>
            <p>Message: {data.message}</p>
            <p>Time: {new Date(data.timestamp).toLocaleString()}</p>
          </>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}

export default App;
