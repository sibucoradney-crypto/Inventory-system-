import React from "react";

function ProductList({ products, editProduct, deleteProduct }) {
  return (
    <table className="table table-bordered">
      <thead className="table-dark">
        <tr>
          <th>Product Name</th>
          <th>Category</th>
          <th>Quantity</th>
          <th>Price (₱)</th>
          <th>Supplier</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="6" className="text-center">
              No products available
            </td>
          </tr>
        ) : (
          products.map((product) => {
            // Ensure price is a valid number
            const price = Number(product.price);
            return (
              <tr key={product.id}>
                <td>{product.product_name}</td>
                <td>{product.category}</td>
                <td>{product.quantity}</td>
                <td>{isNaN(price) ? "0.00" : price.toFixed(2)}</td>
                <td>{product.supplier}</td>
                <td>
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => editProduct(product)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteProduct(product)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })
        )}
      </tbody>
    </table>
  );
}

export default ProductList;
