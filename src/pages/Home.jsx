import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <section className="page center">
      <h1>Welcome to My Collection</h1>
      <p className="subtitle">
        These are some of my favourite places in and around Chittagong.
      </p>

      {/* the number comes from the data, so it updates by itself */}
      <div className="stat-box">
        <span className="stat-number">{items.length}</span>
        <span>places in my collection</span>
      </div>

      <Link to="/items" className="btn">
        See all places
      </Link>
    </section>
  );
}
