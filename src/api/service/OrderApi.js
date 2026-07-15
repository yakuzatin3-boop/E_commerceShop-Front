import API from "../axiosapi/API";

// Create Order login oy hx , hx order buy tv bro
export const createOrder = async (orderData) => {
  try {
    const res = await API.post("/orders", orderData);
    return res.data;
  } catch (error) {
    console.log(
      "Create Order Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Get All Orders 
export const getOrders = async () => {
  try {
    const res = await API.get("/orders");
    return res.data;
  } catch (error) {
    console.log(
      "Get Orders Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Get Orders that ah poy order hx , it like list order and choose to payment
export const getMyOrders = async () => {
  try {
    const res = await API.get("/orders/my");
    return res.data;
  } catch (error) {
    console.log(
      "Get My Orders Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Get Single Order get one product order
export const getOrderById = async (id) => {
  try {
    const res = await API.get(`/orders/${id}`);
    return res.data;
  } catch (error) {
    console.log(
      "Get Order By ID Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Update Order Status (jg mij ter jing tv)
export const updateOrderStatus = async (id, status) => {
  try {
    const res = await API.put(`/orders/${id}/status`, {
      status,
    });
    return res.data;
  } catch (error) {
    console.log(
      "Update Order Status Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Delete Order if jg delete jol ot jg buy
export const deleteOrder = async (id) => {
  try {
    const res = await API.delete(`/orders/${id}`);
    return res.data;
  } catch (error) {
    console.log(
      "Delete Order Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};


// click order product to Pay Order 
export const payOrder = async (id, paymentData = {}) => {
  try {
    const res = await API.post(
      `/orders/${id}/pay`,
      paymentData
    );
    return res.data;
  } catch (error) {
    console.log(
      "Pay Order Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Verify Payment qr bakong ng hx ah poy
export const verifyPayment = async (transactionId) => {
  try {
    const res = await API.post("/orders/verify", {
      transactionId,
    });

    return res.data;
  } catch (error) {
    console.log(
      "Verify Payment Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};


// Generate QR Code for pay ah poy
export const generateOrderQr = async (id) => {
  try {
    const res = await API.post(
      `/orders/${id}/generate-qr`
    );

    return res.data;
  } catch (error) {
    console.log(
      "Generate QR Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Get QR Code hx pay tv job hx ah poy
export const getOrderQr = async (id) => {
  try {
    const res = await API.get(
      `/orders/${id}/qr`
    );

    return res.data;
  } catch (error) {
    console.log(
      "Get QR Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};