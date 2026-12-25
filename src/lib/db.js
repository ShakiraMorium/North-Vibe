export const db = {
  subscribers: new Set(['archive@north-vibe.com']),
  orders: [],
  contactMessages: [],

  addSubscriber(email) {
    if (!email || !email.includes('@')) return false;
    this.subscribers.add(email.toLowerCase());
    return true;
  },

  addContactMessage(data) {
    const entry = { id: `msg_${Date.now()}`, timestamp: new Date().toISOString(), ...data };
    this.contactMessages.push(entry);
    return entry;
  },

  createOrder(cartItems, customerDetails) {
    const order = {
      id: `ORD-NV-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      items: cartItems,
      customer: customerDetails,
      status: 'confirmed',
    };
    this.orders.push(order);
    return order;
  }
};
