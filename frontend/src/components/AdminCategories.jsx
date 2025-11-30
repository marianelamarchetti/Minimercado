import React, { useEffect, useState } from 'react';
import Modal from './GenericModal'; 
import { getCategories, createCategory, updateCategory, deleteCategory } from '../services/api';
import { FaEdit, FaTrash } from 'react-icons/fa';
import '../styles/component/AdminCategories.scss';


const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [form, setForm] = useState({ name: '' });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  //Trae las categorías desde la API
  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  //Abrir modal crear/editar
  const openModal = (category = null) => {
    setEditingCategory(category);
    setForm(category ? { ...category } : { name: '' });
    setShowModal(true);
  };

  //Manejar cambios en el input
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  //Guardar nueva categoría o actualizar
  const handleSave = async () => {
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, form);
      } else {
        await createCategory(form);
      }
      setShowModal(false);
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  //Eliminar categoría
  const handleDelete = async () => {
    try {
      await deleteCategory(categoryToDelete.id);
      setShowDeleteModal(false);
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-categories">
    <h2>Gestión de Categorías</h2>
    <button onClick={() => openModal()}>Nueva Categoría</button>

    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {categories.map(cat => (
          <tr key={cat.id}>
            <td>{cat.name}</td>
            <td>
              <div className="action-buttons">
                <button onClick={() => openModal(cat)} className="edit-btn">
                  <FaEdit />
                </button>
                <button
                  onClick={() => {
                    setCategoryToDelete(cat);
                    setShowDeleteModal(true);
                  }}
                  className="delete-btn"
                >
                  <FaTrash />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>

    {/* Modal Crear/Editar */}
    <Modal show={showModal} onClose={() => setShowModal(false)}>
      <h3>{editingCategory ? 'Editar Categoría' : 'Nueva Categoría'}</h3>
      <input
        name="name"
        placeholder="Nombre"
        value={form.name}
        onChange={handleChange}
      />
      <button onClick={handleSave}>Guardar</button>
    </Modal>

    {/* Modal Eliminar */}
    <Modal show={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
      <p>
        ¿Seguro que querés eliminar <strong>{categoryToDelete?.name}</strong>?
      </p>
      <div className="delete-buttons">
        <button onClick={() => setShowDeleteModal(false)}>Cancelar</button>
        <button onClick={handleDelete}>Eliminar</button>
      </div>
    </Modal>
  </div>

    );
};

export default AdminCategories;
