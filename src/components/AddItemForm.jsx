import React from 'react';
function AddItemForm({ onAdd }) {
  const [name, setName] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === '') {
      return;
    }

    onAdd(name);
    setName('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Item</h2>

      <label htmlFor="item-name">Name:</label>
      <input
        id="item-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter item name"
      />

      <button type="submit">Add Item</button>
    </form>
  );
}

export default AddItemForm;