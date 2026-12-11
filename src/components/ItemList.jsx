function ItemList({ items, onSelect }) {
  return (
    <div>
      <h2>Items List</h2>

      {items.map((item) => (
        <div key={item.id}>
          <button onClick={() => onSelect(item)}>
            {item.name}
          </button>
        </div>
      ))}
    </div>
  );
}

export default ItemList;