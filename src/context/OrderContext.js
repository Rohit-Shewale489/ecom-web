import React, { createContext, useContext, useState } from 'react';

const OrderContext = createContext();

export const useOrders = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const placeOrder = (orderData) => {
    const newOrder = {
      id: 'ORD' + Date.now().toString().slice(-8),
      ...orderData,
      status: 'confirmed',
      statusHistory: [
        { status: 'confirmed', date: new Date().toISOString(), message: 'Order placed successfully' },
      ],
      placedAt: new Date().toISOString(),
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const getOrderById = (orderId) => {
    return orders.find(order => order.id === orderId);
  };

  const updateOrderStatus = (orderId, status, message) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? {
              ...order,
              status,
              statusHistory: [
                ...order.statusHistory,
                { status, date: new Date().toISOString(), message },
              ],
            }
          : order
      )
    );
  };

  const cancelOrder = (orderId) => {
    updateOrderStatus(orderId, 'cancelled', 'Order cancelled by user');
  };

  return (
    <OrderContext.Provider value={{
      orders,
      placeOrder,
      getOrderById,
      updateOrderStatus,
      cancelOrder,
    }}>
      {children}
    </OrderContext.Provider>
  );
};
