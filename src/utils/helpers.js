export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const generateWhatsAppMessage = (product) => {
  return `Hi Shivam Electronics,\n\nI am interested in:\n\n*${product.title}*\n💰 Price: *NPR ${product.price}*\n\nCould you please provide more details and availability?`;
};

export const generateCheckoutMessage = (cartItems, total) => {
  let message = 'Hi Shivam Electronics,\n\nI would like to place an order for:\n\n';
  
  cartItems.forEach((item, index) => {
    message += `${index + 1}. *${item.title}*\n   Quantity: ${item.quantity}\n   Total: NPR ${item.price * item.quantity}\n\n`;
  });
  
  message += `\n📊 *Order Summary*\nTotal Amount: *NPR ${total}*\n\nPlease confirm availability and delivery details.`;
  
  return message;
};

export const downloadJSON = (data, filename) => {
  const element = document.createElement('a');
  const file = new Blob([data], { type: 'application/json' });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

export const getInitials = (name) => {
  return name
    .split(' ')
    .map((word) => word[0].toUpperCase())
    .join('');
};

export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const openWhatsApp = (message, phoneNumber) => {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
};

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};