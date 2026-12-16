import { useState } from "react";
import ItemCard from "../components/ItemCard.jsx";
import { items } from "../data/items.js";

export default function Items() {
  // what the user has typed in the search box
  const [search, setSearch] = useState("");

  // this is worked out from "search", so it does not need its own state
  const foundItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <section className="page">
      <h1>Places</h1>

      <label htmlFor="search">Search by name</label>
      <input
        id="search"
        className="search-input"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p className="count">
        Showing {foundItems.length} of {items.length}
      </p>

      {foundItems.length === 0 ? (
        <p className="empty">Nothing found. Try another name.</p>
      ) : (
        <div className="grid">
          {foundItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
