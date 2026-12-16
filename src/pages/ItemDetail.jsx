import { useParams, useNavigate } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetail() {
  const { id } = useParams(); // the id from the address, as text
  const navigate = useNavigate();

  // Number() is needed because "1" === 1 is false
  const item = items.find((place) => place.id === Number(id));

  // wrong id, for example /items/999
  if (!item) {
    return (
      <section className="page">
        <h1>Place not found</h1>
        <p className="empty">There is no place with the id "{id}".</p>
        <button className="btn back-btn" onClick={() => navigate("/items")}>
          Back to list
        </button>
      </section>
    );
  }

  return (
    <section className="page">
      <h1>{item.name}</h1>
      <div className="card">
        <span className="badge">{item.category}</span>
        <p>
          <strong>ID:</strong> {item.id}
        </p>
        <p>
          <strong>Area:</strong> {item.area}
        </p>
        <p>
          <strong>Best time to visit:</strong> {item.bestTime}
        </p>
      </div>
      <button className="btn back-btn" onClick={() => navigate("/items")}>
        Back to list
      </button>
    </section>
  );
}
