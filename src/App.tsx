import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [seconds, setSeconds] = useState(3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  // ✅ Your tracking link
  const trackingLink = "https://trkfy.org/aff_c?offer_id=316&aff_id=170122";

  return (
    <div className="container">

      <div className="badge">LIMITED SPOTS AVAILABLE</div>

      <h1>Become a Shein Product Tester</h1>

      <p className="subtitle">
        Join hundreds of verified reviewers receiving free fashion items every month.
      </p>

      <div className="card">
        <h3>Next Review Round Starts In</h3>

        <div className="timer">
          {hours}:{minutes}:{secs}
        </div>

        {/* ✅ Apply Now button opens in the same page */}
        <button
          className="button"
          onClick={() => window.location.href = trackingLink}
        >
          Apply Now
        </button>

        <p className="small">
          Over 1,200+ products reviewed this month
        </p>
      </div>

      <div className="reviews">
        <div className="review">
          ⭐⭐⭐⭐⭐ <br />
          “Received my package in 3 days!”
        </div>

        <div className="review">
          ⭐⭐⭐⭐⭐ <br />
          “Amazing experience, totally worth it.”
        </div>
      </div>

    </div>
  );
}

export default App;
