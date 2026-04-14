function shippingCost(){
    let orderCost = (document.getElementById("totalOrder").value);
    let isPremium = document.getElementById("isPremium").value === "true";
 
    let shipping = (isPremium || orderCost >20)?document.getElementById("shippingCost").textContent = "the shippingCost is free":document.getElementById("shippingCost"),textContent = "The shippingCost is 2 dollars"}