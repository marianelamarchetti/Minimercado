import React, { useEffect, useState } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct, getCategories } from '../services/api';
import Modal from './GenericModal';
import { FaEdit, FaTrash } from 'react-icons/fa';
import '../styles/component/AdminProducts.scss';


const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', categoryId: '', image: '', imageFile: null });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  //Trae productos desde la API
  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (error) {
      console.error('Error al cargar productos:', error);
    }
  };

  //Trae categorías desde la API
  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  //Abre el modal de crear/editar
  const openModal = (product = null) => {
    setEditingProduct(product);
    setForm(product 
      ? { 
          name: product.name, 
          price: product.price, 
          categoryId: product.Category?.id || '', 
          image: product.image || '', 
          imageFile: null 
        } 
      : { name: '', price: '', categoryId: '', image: '', imageFile: null });
    setShowModal(true);
  };

  //Maneja cambios en inputs y select
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  //Maneja carga de imagen
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, imageFile: file, image: URL.createObjectURL(file) });
    }
  };

  //Guarda producto nuevo o editado
  const handleSave = async () => {
    try {
      const payload = new FormData();
      payload.append('name', form.name);
      payload.append('price', form.price);
      payload.append('categoryId', form.categoryId);
      if (form.imageFile) payload.append('image', form.imageFile);

      if (editingProduct) {
        await updateProduct(editingProduct.id, payload);
      } else {
        await createProduct(payload);
      }

      setShowModal(false);
      fetchProducts();
    } catch (error) {
      console.error('Error al guardar producto:', error);
    }
  };

  // Elimina producto
  const handleDelete = async () => {
    try {
      await deleteProduct(productToDelete.id);
      setShowDeleteModal(false);
      fetchProducts();
    } catch (error) {
      console.error('Error al eliminar producto:', error);
    }
  };

  return (
    <div className="admin-products">
      <h2>Gestión de Productos</h2>
      <button onClick={() => openModal()}>Nuevo Producto</button>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Imagen</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>${p.price}</td>
                <td>
                  {p.image && <img src={`http://localhost:5000${p.image}`} alt={p.name} width="50" />}
                </td>
                <td>{p.Category?.name || 'Sin categoría'}</td>
                <td>
                  <div className="action-buttons">
                    <button onClick={() => openModal(p)} className="edit-btn">
                      <FaEdit /> 
                    </button>
                    <button onClick={() => { setProductToDelete(p); setShowDeleteModal(true); }} className="delete-btn">
                      <FaTrash /> 
                    </button> 
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/*Modal Crear/Editar Producto */}
      <Modal show={showModal} onClose={() => setShowModal(false)}>
        <h3>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h3>

        <div className="form-group">
          <label>Nombre</label>
          <input name="name" placeholder="Nombre" value={form.name} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Precio</label>
          <input name="price" type="number" placeholder="Precio" value={form.price} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Categoría</label>
          <select name="categoryId" value={form.categoryId} onChange={handleChange}>
            <option value="">Seleccionar categoría</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Imagen</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {form.image && (
            <img
              src={form.imageFile ? URL.createObjectURL(form.imageFile) : `http://localhost:5000${form.image}`}
              alt="Vista previa"
              className="preview"
            />
          )}
        </div>

        <button onClick={handleSave} className="save-btn">Guardar</button>
      </Modal>

      {/*Modal Confirmar Eliminación */}
      <Modal show={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <p>¿Seguro que querés eliminar <strong>{productToDelete?.name}</strong>?</p>
        <div className="delete-buttons">
          <button className="cancel-btn" onClick={() => setShowDeleteModal(false)}>Cancelar</button>
          <button className="confirm-delete" onClick={handleDelete}>Eliminar</button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminProducts;
