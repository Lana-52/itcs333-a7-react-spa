function ItemDetails({ item }) {
  if (!item) {
    return <p>Select an item to see details.</p>;
  }

  return (
    <div>
      <h2>Item Details</h2>
      <p>Name: {item.name}</p>
      <p>Price: ${item.price}</p>
    </div>
  );
}

export default ItemDetails;