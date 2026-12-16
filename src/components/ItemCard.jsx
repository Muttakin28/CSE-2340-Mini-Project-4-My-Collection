import { Link } from "react-router-dom";

// shows one place
export default function ItemCard({ item }) {
  return (
    <article className="card">
      <h2>{item.name}</h2>
      <span className="badge">{item.category}</span>
      <p>{item.area}</p>
      <Link to={`/items/${item.id}`} className="btn">
        View details
      </Link>
    </article>
  );
}
