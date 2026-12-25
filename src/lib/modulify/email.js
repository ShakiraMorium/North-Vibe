export const emailService = {
  async sendOrderConfirmation(order) {
    console.log(`[EmailService] Order confirmation sent to ${order.customer?.email} for Order #${order.id}`);
    return { success: true };
  },

  async sendBackInStockAlert(email, garmentId) {
    console.log(`[EmailService] Back in stock alert queued for ${email} on item ${garmentId}`);
    return { success: true };
  }
};
