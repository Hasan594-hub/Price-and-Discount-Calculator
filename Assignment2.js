// Product variables
var productName = "Iphone 17";
var basePrice = 50000;            //in Rs.
var discountPercentage = 10;      //in %.
var taxRate = 18;                 //in %.
var stockStatus = "limited";

// Price after Discount 
function calculateDiscountedPrice(basePrice, discountPercentage) {
    var discountedPrice = (basePrice * discountPercentage) / 100;    //5000/-
    return basePrice - discountedPrice;
}

// Tax Calculation
function calculateTax(discountedPrice, taxRate) {
    return (discountedPrice * taxRate) / 100;  
}

// Final Price
function calculateFinalPrice(basePrice, discountedPrice, taxRate) {
    var afterDiscountedPrice =  calculateDiscountedPrice(basePrice, discountPercentage);
    var taxAmount = calculateTax(afterDiscountedPrice, taxRate);
    return afterDiscountedPrice + taxAmount;
}

// Shipping message based on final price
function isFreeShipping(finalPrice) {
  if (finalPrice >= 500) {
    return "Free Shipping";
  } else {
    return "Shipping: Rs.49";
  }
}

// Stock message based on status string
function getStockMessage(status) {
  switch (status) {
    case "in_stock":
      return "In Stock";
    case "limited":
      return "Limited Stock";
    case "out_of_stock":
      return "Out of Stock";
    default:
      return "Unknown Status";
  }
}

// Call all six functions and print the summary
var discountedPrice = calculateDiscountedPrice(basePrice, discountPercentage);
var taxAmount = calculateTax(afterDiscountedPrice, taxRate);
var finalPrice = calculateFinalPrice(basePrice, discountPercentage, taxRate);
var shippingMessage = isFreeShipping(finalPrice);
var stockMessage = getStockMessage(stockStatus);

console.log("===== PRICE SUMMARY =====");
console.log("Product          : " + productName);
console.log("Base Price       : Rs." + basePrice.toFixed(2));
console.log("Discount         : " + discountPercentage + "%");
console.log("Discounted Price : Rs." + discountedPrice.toFixed(2));
console.log("Tax (" + taxRate + "%)       : Rs." + taxAmount.toFixed(2));
console.log("Final Price      : Rs." + finalPrice.toFixed(2));
console.log("Shipping         : " + shippingMessage);
console.log("Stock Status     : " + stockMessage);
console.log("=========================");