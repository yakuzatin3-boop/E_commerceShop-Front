import { createContext, useContext, useState } from "react";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getOrders,
  deleteOrder,
  updateOrderStatus,
  payOrder,
  verifyPayment,
  generateOrderQr,
  getOrderQr,
} from "../api/service/OrderApi";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentQr, setCurrentQr] = useState(null);

  // Get All Orders
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const data = await getOrders();

      setOrders(data.orders || []);

      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Get My Orders
  const fetchMyOrders = async () => {
    try {
      setLoading(true);

      const data = await getMyOrders();

      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Get Single Order
  const fetchOrderById = async (id) => {
    try {
      return await getOrderById(id);
    } catch (error) {
      console.error(error);
    }
  };

  // Create Order
  const addOrder = async (orderData) => {
    try {
      const data = await createOrder(orderData);

      await fetchOrders();

      return data;
    } catch (error) {
      console.error(error);
    }
  };

  // Update Status (jg mij jg tv ah poy)
  const changeOrderStatus = async (id, status) => {
    try {
      const data = await updateOrderStatus(id, status);

      setOrders((prev) =>
        prev.map((order) =>
          order._id === id
            ? { ...order, status }
            : order
        )
      );

      return data;
    } catch (error) {
      console.error(error);
    }
  };

  // Delete Order if jg delete vinh
  const removeOrder = async (id) => {
    try {
      await deleteOrder(id);

      setOrders((prev) =>
        prev.filter((order) => order._id !== id)
      );
    } catch (error) {
      console.error(error);
    }
  };

  // Pay Order 
  const makePayment = async (
    orderId,
    paymentData = {}
  ) => {
    try {
      const data = await payOrder(
        orderId,
        paymentData
      );

      await fetchOrders();

      return data;
    } catch (error) {
      console.error(error);
    }
  };

  // Verify Bakong Payment and than it will generate the QR for you ah pou
  const checkPayment = async (transactionId) => {
    try {
      return await verifyPayment(
        transactionId
      );
    } catch (error) {
      console.error(error);
    }
  };

  // Generate KHQR if you click pay
  const createQr = async (orderId) => {
    try {
      const data = await generateOrderQr(
        orderId
      );

      setCurrentQr(data);

      return data;
    } catch (error) {
      console.error(error);
    }
  };

  // Get Existing QR
  const fetchQr = async (orderId) => {
    try {
      const data = await getOrderQr(orderId);

      setCurrentQr(data);

      return data;
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        loading,
        currentQr,

        fetchOrders,
        fetchMyOrders,
        fetchOrderById,

        addOrder,
        changeOrderStatus,
        removeOrder,

        makePayment,
        checkPayment,

        createQr,
        fetchQr,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  return useContext(OrderContext);
};