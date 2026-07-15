import { useEffect, useState } from "react";
import { getOrders, updateOrderStatus, deleteOrder } from "../../api/service/OrderApi";
import toast from "react-hot-toast";

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getOrders();
      setOrders(data?.orders || []);
    } catch (err) {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      toast.success("Status updated");
      load();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this order?")) return;
    try {
      await deleteOrder(id);
      toast.success("Deleted");
      load();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="bg-white rounded shadow p-6">
      <h1 className="text-2xl font-semibold mb-4">Orders</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="pb-2">Order ID</th>
              <th className="pb-2">Customer</th>
              <th className="pb-2">Total</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id || o.id}>
                <td className="py-2">{o._id || o.id}</td>
                <td className="py-2">{o.user?.name || o.customer}</td>
                <td className="py-2">${o.total}</td>
                <td className="py-2">{o.status}</td>
                <td className="py-2">
                  <select
                    defaultValue={o.status}
                    onChange={(e) => handleStatus(o._id || o.id, e.target.value)}
                    className="border px-2 py-1 mr-2"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                  <button className="text-red-600" onClick={() => handleDelete(o._id || o.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
