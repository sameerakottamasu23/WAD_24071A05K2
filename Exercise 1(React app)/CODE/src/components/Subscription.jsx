import { useState } from "react";
import { Link } from "react-router-dom";

function Subscription() {
  const [plan, setPlan] = useState("Free - Rs. 0");

  const plans = [
    {
      name: "Free",
      price: "Rs. 0",
      displayPrice: "\u20b90",
      details: "Limited songs with basic access",
    },
    {
      name: "Premium",
      price: "Rs. 199 per month",
      displayPrice: "\u20b9199 per month",
      details: "Ad-free music and unlimited skips",
    },
    {
      name: "Family",
      price: "Rs. 499 per month",
      displayPrice: "\u20b9499 per month",
      details: "Access for up to 5 family members",
    },
  ];

  return (
    <div className="container">
      <h1>Subscription</h1>
      <p>Selected Plan: {plan}</p>

      <div className="plan-list">
        {plans.map((item) => (
          <div className="plan-box" key={item.name}>
            <h2>{item.name}</h2>
            <p className="price">{item.displayPrice}</p>
            <p>{item.details}</p>
            <button onClick={() => setPlan(`${item.name} - ${item.price}`)}>
              Select
            </button>
          </div>
        ))}
      </div>

      <Link to="/dashboard">Back to Dashboard</Link>
    </div>
  );
}

export default Subscription;
