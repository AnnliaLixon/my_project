function PricingCards() {
  return (
    <div className="card-container">

      <div className="card-box">
        <h3>Basic</h3>
        <h2>₹499 / month</h2>
        <p>✔️ 1 User</p>
        <p>✔️ 5 Projects</p>
        <p>✔️ Email Support</p>
        <button>Choose Plan</button>
      </div>

      <div className="card-box highlight">
        <h3>Standard</h3>
        <h2>₹999 / month</h2>
        <p>✔️ 5 Users</p>
        <p>✔️ 20 Projects</p>
        <p>✔️ Priority Support</p>
        <button>Choose Plan</button>
      </div>

      <div className="card-box">
        <h3>Premium</h3>
        <h2>₹1499 / month</h2>
        <p>✔️ Unlimited Users</p>
        <p>✔️ Unlimited Projects</p>
        <p>✔️ 24/7 Support</p>
        <button>Choose Plan</button>
      </div>

    </div>
  );
}

export default PricingCards;