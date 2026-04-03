import React, { useState, useEffect } from "react";
import { Container, Table, Button, Modal, Form, Tab, Tabs, Card, Badge } from "react-bootstrap";
import { FaEdit, FaTrash, FaPlus, FaEnvelope, FaUtensils, FaUser, FaCreditCard, FaUserShield } from "react-icons/fa";

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [adminsList, setAdminsList] = useState([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState({ name: "", password: "" });
  const [showModal, setShowModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "Fast Food",
  });
  const [adminFormData, setAdminFormData] = useState({
    name: "",
    password: "",
  });
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const loggedAdmin = JSON.parse(localStorage.getItem("adminUser"));
    if (loggedAdmin && (loggedAdmin.role === "admin" || loggedAdmin.name)) {
      setIsAdminLoggedIn(true);
      fetchProducts();
      fetchMessages();
      fetchUsers();
      fetchOrders();
      fetchAdmins();
    }
  }, []);

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adminCredentials),
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("adminUser", JSON.stringify(data.user));
        setIsAdminLoggedIn(true);
        fetchProducts();
        fetchMessages();
        fetchUsers();
        fetchOrders();
        fetchAdmins();
      } else {
        alert("Invalid Admin Credentials");
      }
    } catch (err) {
      console.error("Admin Login Error", err);
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("adminUser");
    setAdminCredentials({ name: "", password: "" });
    setIsAdminLoggedIn(false);
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products", err);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/messages");
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Error fetching messages", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users", err);
    }
  };

  const handleShowModal = (product = null) => {
    // ... existing modal logic ...
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "Fast Food",
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => setShowModal(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const uploadData = new FormData();
    uploadData.append("image", file);

    setIsUploading(true);
    try {
      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: uploadData,
      });
      if (res.ok) {
        const data = await res.json();
        setFormData({ ...formData, image: data.imageUrl });
      } else {
        alert("Image upload failed");
      }
    } catch (err) {
      console.error("Error uploading image", err);
      alert("Error uploading image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingProduct
      ? `http://localhost:5000/api/products/${editingProduct.id}`
      : "http://localhost:5000/api/products";
    const method = editingProduct ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert(editingProduct ? "Product updated!" : "Product added!");
        handleCloseModal();
        fetchProducts();
      } else {
        alert("Action failed!");
      }
    } catch (err) {
      console.error("Error", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          alert("Product deleted!");
          fetchProducts();
        }
      } catch (err) {
        console.error("Error deleting product", err);
      }
    }
  };

  const handleDeleteMessage = async (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        const res = await fetch(`http://localhost:5000/api/messages/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          alert("Message deleted!");
          fetchMessages();
        }
      } catch (err) {
        console.error("Error deleting message", err);
      }
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/orders");
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Error fetching orders", err);
    }
  };
  const fetchAdmins = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/admins");
      const data = await res.json();
      setAdminsList(data);
    } catch (err) {
      console.error("Error fetching admins", err);
    }
  };

  const handleShowAdminModal = (admin = null) => {
    if (admin) {
      setEditingAdmin(admin);
      setAdminFormData({ name: admin.name, password: "" });
    } else {
      setEditingAdmin(null);
      setAdminFormData({ name: "", password: "" });
    }
    setShowAdminModal(true);
  };

  const handleCloseAdminModal = () => setShowAdminModal(false);

  const handleAdminChange = (e) => {
    setAdminFormData({ ...adminFormData, [e.target.name]: e.target.value });
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    const url = editingAdmin
      ? `http://localhost:5000/api/admins/${editingAdmin.id}`
      : "http://localhost:5000/api/admins";
    const method = editingAdmin ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adminFormData),
      });

      if (res.ok) {
        alert(editingAdmin ? "Admin updated!" : "Admin added!");
        handleCloseAdminModal();
        fetchAdmins();
      } else {
        const errorMsg = await res.text();
        alert(`Action failed: ${errorMsg}`);
      }
    } catch (err) {
      console.error("Error", err);
    }
  };

  const handleDeleteAdmin = async (id) => {
    if (window.confirm("Are you sure you want to delete this admin account?")) {
      try {
        const res = await fetch(`http://localhost:5000/api/admins/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          alert("Admin deleted!");
          fetchAdmins();
        }
      } catch (err) {
        console.error("Error deleting admin", err);
      }
    }
  };

  if (!isAdminLoggedIn) {
    return (
      <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: "80vh" }}>
        <Card className="shadow-lg border-0 p-4" style={{ width: "100%", maxWidth: "400px" }}>
          <Card.Body>
            <h2 className="text-center fw-bold mb-4">Admin Login</h2>
            <Form onSubmit={handleAdminLogin}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter Admin Name"
                  value={adminCredentials.name}
                  onChange={(e) => setAdminCredentials({ ...adminCredentials, name: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter Admin Password"
                  value={adminCredentials.password}
                  onChange={(e) => setAdminCredentials({ ...adminCredentials, password: e.target.value })}
                  required
                />
              </Form.Group>
              <div className="d-grid">
                <Button variant="primary" type="submit" size="lg">
                  Login as Admin
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold m-0 text-primary">Admin Dashboard</h1>
          <p className="text-muted mb-0">
            Welcome, <strong>{JSON.parse(localStorage.getItem("adminUser"))?.name || 'Admin'}</strong> 
            <span className="ms-2 badge bg-dark">Admin ID: {JSON.parse(localStorage.getItem("adminUser"))?.id || 'N/A'}</span>
          </p>
        </div>
        <Button variant="outline-danger" className="fw-bold px-4" onClick={handleAdminLogout}>Logout</Button>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-3">
          <Card className="border-0 shadow-sm bg-primary text-white p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-0 text-white-50">Total Products</h6>
                <h3 className="fw-bold mb-0">{products.length}</h3>
              </div>
              <FaUtensils size={30} className="text-white-50" />
            </div>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="border-0 shadow-sm bg-success text-white p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-0 text-white-50">Total Users</h6>
                <h3 className="fw-bold mb-0">{users.length}</h3>
              </div>
              <FaUser size={30} className="text-white-50" />
            </div>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="border-0 shadow-sm bg-warning text-white p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-0 text-white-50">Total Orders</h6>
                <h3 className="fw-bold mb-0">{orders.length}</h3>
              </div>
              <FaCreditCard size={30} className="text-white-50" />
            </div>
          </Card>
        </div>
        <div className="col-md-3">
          <Card className="border-0 shadow-sm bg-info text-white p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-0 text-white-50">Total Admins</h6>
                <h3 className="fw-bold mb-0">{adminsList.length}</h3>
              </div>
              <FaUserShield size={30} className="text-white-50" />
            </div>
          </Card>
        </div>
      </div>

      <Tabs defaultActiveKey="products" className="mb-4">
        {/* ... existing tabs (products, messages, users) ... */}
        <Tab eventKey="products" title={<span><FaUtensils className="me-2" />Products</span>}>
          <Card className="shadow-sm border-0 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3>Manage Menu Items</h3>
              <Button variant="success" onClick={() => handleShowModal()}>
                <FaPlus className="me-2" /> Add New Product
              </Button>
            </div>
            <Table responsive hover>
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      <img src={p.image} alt={p.name} style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "5px" }} />
                    </td>
                    <td>{p.name}</td>
                    <td><Badge bg="info">{p.category}</Badge></td>
                    <td>${Number(p.price).toFixed(2)}</td>
                    <td>
                      <Button variant="outline-primary" size="sm" className="me-2" onClick={() => handleShowModal(p)}>
                        <FaEdit />
                      </Button>
                      <Button variant="outline-danger" size="sm" onClick={() => handleDelete(p.id)}>
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Tab>

        <Tab eventKey="messages" title={<span><FaEnvelope className="me-2" />Messages</span>}>
          <Card className="shadow-sm border-0 p-4">
            <h3>Customer Inquiries</h3>
            <Table responsive hover>
              <thead className="table-dark">
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr key={m.id}>
                    <td style={{ whiteSpace: "nowrap" }}>{new Date(m.created_at).toLocaleDateString()}</td>
                    <td>{m.first_name} {m.last_name}</td>
                    <td>{m.email}</td>
                    <td>{m.message}</td>
                    <td>
                      <Button variant="outline-danger" size="sm" onClick={() => handleDeleteMessage(m.id)}>
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Tab>

        <Tab eventKey="users" title={<span><FaUser className="me-2" />Users</span>}>
          <Card className="shadow-sm border-0 p-4">
            <h3>Registered Users</h3>
            <Table responsive hover>
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Joined Date</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{new Date(u.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Tab>

        <Tab eventKey="orders" title={<span><FaCreditCard className="me-2" />Orders</span>}>
          <Card className="shadow-sm border-0 p-4">
            <h3>Customer Orders</h3>
            <Table responsive hover>
              <thead className="table-dark">
                <tr>
                  <th>Order ID</th>
                  <th>User ID</th>
                  <th>Total Amount</th>
                  <th>Address</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>#{o.id}</td>
                    <td>{o.user_id ? `User #${o.user_id}` : "Guest"}</td>
                    <td>${Number(o.total_amount).toFixed(2)}</td>
                    <td>{o.address}</td>
                    <td>
                      <Badge bg={o.status === "Pending" ? "warning" : "success"}>
                        {o.status}
                      </Badge>
                    </td>
                    <td>{new Date(o.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Tab>
        <Tab eventKey="admins" title={<span><FaUserShield className="me-2" />Manage Admins</span>}>
          <Card className="shadow-sm border-0 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3>Administrative Accounts</h3>
              <Button variant="success" onClick={() => handleShowAdminModal()}>
                <FaPlus className="me-2" /> Add New Admin
              </Button>
            </div>
            <Table responsive hover className="align-middle">
              <thead className="table-dark">
                <tr>
                  <th className="py-3">Admin ID</th>
                  <th className="py-3">Admin Name</th>
                  <th className="py-3">Created On</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {adminsList.map((admin) => (
                  <tr key={admin.id}>
                    <td><span className="badge bg-light text-dark fw-bold">#{admin.id}</span></td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2" style={{width: '32px', height: '32px'}}>
                          {admin.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="fw-semibold">{admin.name}</span>
                      </div>
                    </td>
                    <td>{new Date(admin.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</td>
                    <td className="text-center">
                      <Button variant="outline-primary" size="sm" className="me-2" onClick={() => handleShowAdminModal(admin)}>
                        <FaEdit /> Edit
                      </Button>
                      <Button variant="outline-danger" size="sm" onClick={() => handleDeleteAdmin(admin.id)}>
                        <FaTrash /> Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        </Tab>
      </Tabs>

      {/* Product Modal */}
      {/* ... existing product modal ... */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editingProduct ? "Edit Product" : "Add New Product"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Product Name</Form.Label>
              <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select name="category" value={formData.category} onChange={handleChange}>
                <option>Fast Food</option>
                <option>Burger</option>
                <option>French Fries</option>
                <option>Pizza</option>
                <option>Sandwich</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" name="price" value={formData.price} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Product Image</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} />
              {isUploading && <div className="text-muted mt-2">Uploading photo...</div>}
              {formData.image && (
                <div className="mt-2 text-center">
                  <img src={formData.image} alt="Preview" style={{ maxHeight: "150px", borderRadius: "8px", border: "1px solid #ddd", padding: "4px" }} />
                </div>
              )}
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} name="description" value={formData.description} onChange={handleChange} required />
            </Form.Group>
            <div className="d-grid">
              <Button variant="primary" type="submit">
                {editingProduct ? "Save Changes" : "Save Product"}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Admin Modal */}
      <Modal show={showAdminModal} onHide={handleCloseAdminModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editingAdmin ? "Edit Admin Account" : "Add New Admin"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAdminSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Admin Name</Form.Label>
              <Form.Control type="text" name="name" value={adminFormData.name} onChange={handleAdminChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password {editingAdmin && "(Leave blank to keep current)"}</Form.Label>
              <Form.Control type="password" name="password" value={adminFormData.password} onChange={handleAdminChange} required={!editingAdmin} />
            </Form.Group>
            <div className="d-grid">
              <Button variant="primary" type="submit">
                {editingAdmin ? "Save Changes" : "Create Account"}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Admin;
