import React, { useState, useEffect } from "react";
import axios from "axios";
// import "./Home.css"; // ✅ Importing the CSS file

function Home() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ name: "", author: "", price: "", year: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = async () => {
    try {
      const res = await axios.get("http://localhost:3000/books");
      setBooks(res.data);
    } catch (err) {
      console.log("Error while fetching books:", err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.author || !form.price || !form.year) {
      alert("Please fill all fields!");
      return;
    }

    try {
      if (editId) {
        await axios.put(`http://localhost:3000/books/${editId}`, form);
        setEditId(null);
      } else {
        await axios.post("http://localhost:3000/addBook", form);
      }

      setForm({ name: "", author: "", price: "", year: "" });
      getBooks();
    } catch (err) {
      console.log("Error while adding/updating:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/books/${id}`);
      getBooks();
    } catch (err) {
      console.log("Error deleting:", err);
    }
  };

  const handleEdit = (book) => {
    setForm({
      name: book.name,
      author: book.author,
      price: book.price,
      year: book.year,
    });
    setEditId(book._id);
  };

  return (
    <div className="main-container">
      <h1>📚 Book Store App</h1>

      {/* ---------- FORM SECTION ---------- */}
      <div className="form-container">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Book Name" />
        <input name="author" value={form.author} onChange={handleChange} placeholder="Author" />
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" />
        <input name="year" value={form.year} onChange={handleChange} placeholder="Year" />

        <button className="btn-add" onClick={handleSubmit}>
          {editId ? "Update Book" : "Add Book"}
        </button>
      </div>

      {/* ---------- TABLE SECTION ---------- */}
      <table className="book-table">
        <thead>
          <tr>
            <th>Book Name</th>
            <th>Author</th>
            <th>Price (₹)</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.length > 0 ? (
            books.map((book) => (
              <tr key={book._id}>
                <td>{book.name}</td>
                <td>{book.author}</td>
                <td>{book.price}</td>
                <td>{book.year}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(book)}>
                    ✏️ Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(book._id)}>
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No books found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
