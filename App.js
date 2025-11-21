import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductList from "./components/ProductList";
import AddProductForm from "./components/AddProductForm";
import AddEditModal from "./components/AddEditModal";
import SignupForm from "./components/SignupForm";
import LoginForm from "./components/LoginForm";

const API_URL = "http://localhost/inventory-system-api/api.php";
const REGISTER_URL = "http://localhost/inventory-system-api/register.php";
const LOGIN_URL = "http://localhost/inventory-system-api/login.php";

function App() {
  const [user, setUser] = useState(null); // logged-in user
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Fetch products only if user is logged in
  useEffect(() => {
    if (user) fetchProducts();
  }, [user]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  const addProduct = async (product) => {
    try {
      const formattedProduct = {
        product_name: product.productName,
        category: product.category,
        quantity: product.quantity,
        price: product.price,
        supplier: product.supplier,
      };
      await axios.post(API_URL, formattedProduct);
      fetchProducts();
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  const updateProduct = async (updatedProduct) => {
    try {
      const formattedProduct = {
        id: updatedProduct.id,
        product_name: updatedProduct.productName,
        category: updatedProduct.category,
        quantity: updatedProduct.quantity,
        price: updatedProduct.price,
        supplier: updatedProduct.supplier,
      };
      await axios.put(API_URL, formattedProduct);
      fetchProducts();
      setEditingProduct(null);
      setShowModal(false);
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  const deleteProduct = async () => {
    try {
      await axios.delete(`${API_URL}?id=${productToDelete.id}`);
      fetchProducts();
      setProductToDelete(null);
      setShowDeleteModal(false);
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const handleSave = (product) => {
    if (editingProduct) updateProduct(product);
    else addProduct(product);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setCategoryFilter("All");
  };

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.product_name.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
      p.supplier.toLowerCase().includes(searchTerm.toLowerCase().trim());
    const matchesCategory =
      categoryFilter === "All" ||
      categoryFilter === "" ||
      p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const handleLogout = () => setUser(null);

  return (
    <div className="container mt-5">
      {!user ? (
        <>
          <h1 className="text-center mb-4">
            📦 Inventory Management Login/Signup
          </h1>
          <div className="row">
            <div className="col-md-6">
              <LoginForm onLogin={setUser} loginUrl={LOGIN_URL} />
            </div>
            <div className="col-md-6">
              <SignupForm registerUrl={REGISTER_URL} />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>📦 Inventory Management System</h1>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>

          <AddProductForm addProduct={addProduct} />

          <div className="row mb-3">
            <div className="col-md-4 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Search by product or supplier..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="col-md-4 mb-2">
              <select
                className="form-select"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-4 mb-2">
              <button
                className="btn btn-secondary w-100"
                onClick={resetFilters}
              >
                Reset Filter
              </button>
            </div>
          </div>

          <ProductList
            products={filteredProducts}
            editProduct={(product) => {
              setEditingProduct(product);
              setShowModal(true);
            }}
            deleteProduct={(product) => {
              setProductToDelete(product);
              setShowDeleteModal(true);
            }}
          />

          {showModal && (
            <AddEditModal
              editingProduct={editingProduct}
              onSave={handleSave}
              onClose={() => setShowModal(false)}
            />
          )}

          {showDeleteModal && (
            <div
              className="modal fade show d-block"
              tabIndex="-1"
              style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
            >
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content rounded-4 shadow">
                  <div className="modal-header bg-danger text-white">
                    <h5 className="modal-title">Confirm Deletion</h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowDeleteModal(false)}
                    ></button>
                  </div>
                  <div className="modal-body">
                    <p>
                      Delete product{" "}
                      <strong>{productToDelete?.product_name}</strong>?
                    </p>
                  </div>
                  <div className="modal-footer">
                    <button
                      className="btn btn-secondary"
                      onClick={() => setShowDeleteModal(false)}
                    >
                      Cancel
                    </button>
                    <button className="btn btn-danger" onClick={deleteProduct}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
