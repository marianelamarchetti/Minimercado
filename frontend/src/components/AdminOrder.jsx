import React, { useEffect, useState } from 'react';
import { getOrders, deleteOrder, updateOrder } from '../services/api';
import Modal from './GenericModal';
import { FaEye, FaCheck, FaBox, FaTrash } from 'react-icons/fa';
import '../styles/component/AdminOrder.scss';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);

   // Función para obtener pedidos desde la API
  const fetchOrders = async () => {
    try {
      const res = await getOrders();
      setOrders(res.data || []);
    } catch (error) {
      console.error('Error al cargar pedidos:', error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Aceptar pedido (cambia estado a "preparando")
  const handleAccept = async (order) => {
    try {
      await updateOrder(order.id, { status: 'preparando' });
      fetchOrders();
    } catch (error) {
      console.error('Error al actualizar pedido:', error);
    }
  };

  // Marcar pedido como entregado
  const handleMarkAsDelivered = async (order) => {
    try {
      await updateOrder(order.id, { status: 'entregado' });
      fetchOrders();
    } catch (error) {
      console.error('Error al actualizar pedido:', error);
    }
  };

  // Eliminar pedido
  const handleDelete = async () => {
    try {
      await deleteOrder(orderToDelete.id);
      setShowDeleteModal(false);
      fetchOrders();
    } catch (error) {
      console.error('Error al eliminar pedido:', error);
    }
  };

  return (
    <div className="admin-orders">
      <main className="orders-container">
        <h2>Gestión de Pedidos</h2>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Número</th>
                <th>Cliente</th>
                <th>Email</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.orderNumber}</td>
                  <td>{o.User?.name || 'Sin nombre'}</td>
                  <td>{o.User?.email || 'Sin email'}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td>${o.total}</td>
                  <td className={`estado ${o.status}`}>{o.status}</td>
                  <td className="acciones">
                    <button
                      className="ver"
                      title="Ver pedido"
                      onClick={() => {
                        setSelectedOrder(o);
                        setShowViewModal(true);
                      }}
                    >
                      <FaEye />
                    </button>

                    {o.status === 'pendiente' && (
                      <button
                        className="aceptar"
                        title="Aceptar pedido"
                        onClick={() => handleAccept(o)}
                      >
                        <FaCheck />
                      </button>
                    )}

                    {o.status === 'preparando' && (
                      <button
                        className="entregar"
                        title="Marcar como entregado"
                        onClick={() => handleMarkAsDelivered(o)}
                      >
                        <FaBox />
                      </button>
                    )}

                    <button
                      className="eliminar"
                      title="Eliminar pedido"
                      onClick={() => {
                        setOrderToDelete(o);
                        setShowDeleteModal(true);
                      }}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Modal Ver Pedido */}
        <Modal show={showViewModal} onClose={() => setShowViewModal(false)}>
          {selectedOrder && (
            <>
              <h3>Pedido #{selectedOrder.orderNumber}</h3>
              <p><strong>Cliente:</strong> {selectedOrder.User?.name || 'Sin nombre'}</p>
              <p><strong>Email:</strong> {selectedOrder.User?.email || 'Sin email'}</p>
              <p><strong>Dirección:</strong> {selectedOrder.User?.address || 'Sin dirección'}</p>
              <p><strong>Fecha:</strong> {new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
              <p><strong>Productos:</strong> {(selectedOrder.OrderItems || [])
                .map((item) => item.Product?.name)
                .join(', ') || 'Sin productos'}</p>
              <p><strong>Total:</strong> ${selectedOrder.total}</p>
              <p><strong>Estado:</strong> {selectedOrder.status}</p>
            </>
          )}
        </Modal>

        {/* Modal Eliminar */}
        <Modal show={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
          <p>¿Seguro que querés eliminar el pedido #{orderToDelete?.orderNumber}?</p>
          <div className="delete-buttons">
            <button className="cancelar" onClick={() => setShowDeleteModal(false)}>Cancelar</button>
            <button className="confirmar" onClick={handleDelete}>Eliminar</button>
          </div>
        </Modal>
      </main>
    </div>
  );
};

export default AdminOrders;


