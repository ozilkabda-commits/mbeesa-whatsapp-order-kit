function createWhatsAppOrderLink(phone, product, priceKSh, location) {
  const message = [
    "Hello, I want to order:",
    "Product: " + product,
    "Price: KSh " + priceKSh,
    "My location: " + location,
    "Please confirm delivery fee before dispatch."
  ].join("\n");
  return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
}

// Example: console.log(createWhatsAppOrderLink(
//   "254741148085", "Pure Honey 500g", 900, "Machakos Town"
// ));