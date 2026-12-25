// Delivery Fee
// Rules: Regular delivery cost is 3₾ + 0.5₾ per km.
// For members delivery is free. 
// For orders minimum 70₾ delivery is free


// Data

const totalOrder = 55;
const kmDistance = 14;
const isMember = false;


// Calculation

const regularCost = 3 + 0.5 * kmDistance;


// Decision

let deliveryFee;
let deliveryMessage;

if (isMember || totalOrder >= 70) {
    deliveryFee = 0
} else deliveryFee = regularCost;

if (deliveryFee === 0) {
    deliveryMessage = "0₾";
} else { deliveryMessage = regularCost + "₾" };

let memberStatus = isMember ? "You are a member." : "You aren't a member, get membership.";


// Result

console.log(`
         Member Status: ${memberStatus} 
         Your total order: ${totalOrder}₾ 
         Delivery distance: ${kmDistance}km 
         Delivery fee: ${deliveryMessage}`);