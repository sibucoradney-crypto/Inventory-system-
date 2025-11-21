import React, { useState } from "react";

function EditItemForm({ currentItem, updateItem, cancelEdit }) {
  const [itemName, setItemName] = useState(currentItem.itemName);
  const [category, setCategory] = useState(currentItem.category);
  const [location, setLocation] = useState(currentItem.location);
  const [status, setStatus] = useState(currentItem.status);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateItem(currentItem.id, {
      id: currentItem.id,
      itemName,
      category,
      location,
      status,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <div className="row g-2">
        <div className="col">
          <input
            type="text"
            className="form-control"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Item Name"
            required
          />
        </div>{" "}
        <div className="col">
          <input
            type="text"
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Category"
            required
          />
        </div>{" "}
        <div className="col">
          <input
            type="text"
            className="form-control"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            required
          />
        </div>{" "}
        <div className="col">
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Owned"> Owned </option>{" "}
            <option value="Borrowed"> Borrowed </option>{" "}
            <option value="Lent"> Lent </option>{" "}
          </select>{" "}
        </div>{" "}
        <div className="col-auto">
          <button type="submit" className="btn btn-success me-2">
            Save{" "}
          </button>{" "}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={cancelEdit}
          >
            Cancel{" "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </form>
  );
}

export default EditItemForm;
