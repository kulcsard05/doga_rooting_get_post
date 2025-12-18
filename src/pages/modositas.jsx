import { useState, useEffect } from 'react';
import { useNavigate, Link } from "react-router-dom";
import axios from 'axios';
import '../App.css';

export const Modositas = () => {
  const navigate = useNavigate();
  const [productId, setProductId] = useState('');
  const [adat, setAdat] = useState({
    id: 0,
    name: '',
    price: 0
  });

  useEffect(() => {

    axios.get(`https://localhost:7242/api/Products/${productId}`)
      .then((res) => setAdat(res.data))
      .catch((error) => console.log('Error:', error));
  }, [productId]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setAdat((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!productId) return;

    axios.put(`https://localhost:7242/api/Products/${productId}`, adat)
      .then(() => navigate("/"))
      .catch((error) => console.log("Error:", error));
  };
  return (
    <div className="p-5 content bg-whitesmoke text-center">
      <h2>Termék módosítása</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group row pb-3">
          <label htmlFor="productId" className="form-label"> ID</label>
          <input
            type="number"
            className="form-control"
            id="productId"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            placeholder="Add meg a termék ID-jét"
          />
        </div>
        <div className="form-group row pb-3">
          <label htmlFor="name" className="form-label">Nev</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={adat.name}
            onChange={handleInputChange}
          />
        </div>
        <div className="form-group row pb-3">
          <label htmlFor="price" className="form-label">ar</label>
          <input
            type="number"
            className="form-control"
            id="price"
            name="price"
            value={adat.price}
            onChange={handleInputChange}
          />
        </div>
        <button type="submit" className="btn btn-success">Mentes</button>
        &nbsp;&nbsp;&nbsp;
        <span className="btn btn-warning">
          <Link to="/" style={{ textDecoration: 'none', color: 'red' }}>Vissza</Link>
        </span>
      </form>
    </div>
  );
};