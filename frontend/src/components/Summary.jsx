import { useEffect, useState } from "react";
import API from "../api";

function Summary() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/expenses/summary").then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h3>Summary</h3>

      {data.map((d, i) => (
        <p key={i}>
          <strong>{d.date}</strong> → ₹{d.total}
        </p>
      ))}
    </div>
  );
}

export default Summary;