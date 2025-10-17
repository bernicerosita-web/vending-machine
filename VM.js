let cart = [];
let discount = 0;

document.querySelectorAll(".add-btn").forEach(button => 
    {
    button.addEventListener("click", () => 
        {
        const snack = button.parentElement;
        const name = snack.dataset.name;
        const price = parseFloat(snack.dataset.price);
        const stockEl = snack.querySelector(".stock");
        let stock = parseInt(snack.dataset.stock);
        const qtyInput = snack.querySelector(".qty");
        const qty = parseInt(qtyInput.value);

        if (!qty || qty <= 0) 
        {
            alert("Invalid quantity!");
            return;
        }

        if (qty > stock) 
        {
            alert("Not enough stock available!");
            return;
        }

        snack.dataset.stock = stock - qty;
        stockEl.textContent = snack.dataset.stock;

        const existingItem = cart.find(item => item.name === name);
        if (existingItem) 
        {
            existingItem.qty += qty;
        } 

        else 
        {
            cart.push({ name, qty, price });
        }

        updateCart();
        qtyInput.value = "";
    });
});

function updateCart() 
{
    const cartContainer = document.getElementById("cartItems");
    const totalEl = document.getElementById("total");
    cartContainer.innerHTML = "";

    let total = 0;
    cart.forEach((item, index) => 
        {
        total += item.qty * item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `${item.name} (x${item.qty}) 
        <button onclick="removeItem(${index})">Remove</button>`;
        cartContainer.appendChild(div);
    });


    const discountedTotal = total - (total * discount);
    totalEl.textContent = discountedTotal.toFixed(2);
}

function removeItem(index) 
{
    const item = cart[index];
    const snack = [...document.querySelectorAll(".snack")].find(s => s.dataset.name === item.name);
    snack.dataset.stock = parseInt(snack.dataset.stock) + item.qty;
    snack.querySelector(".stock").textContent = snack.dataset.stock;

    cart.splice(index, 1);
    updateCart();
}


document.getElementById("applyDiscount").addEventListener("click", () => 
    {
    const code = document.getElementById("discountCode").value.trim().toUpperCase();
    const msg = document.getElementById("discountMessage");

    if (code === "CRUNCHY") 
    {
        discount = 0.10;
        msg.textContent = "Discount applied! 10% off.";
    } 
    
    else 
    {
        discount = 0;
        msg.textContent = "Invalid code.";
        msg.style.color = "red";
    }

    updateCart();
});


document.getElementById("checkoutBtn").addEventListener("click", checkout);

function checkout() 
{
    if (cart.length === 0) 
    {
        alert("Your cart is empty!");
        return;
    }

    let total = parseFloat(document.getElementById("total").textContent);
    let paymentMethod = prompt("Choose payment method: cash, gpay, or card").toLowerCase();

    if (paymentMethod === "cash") 
    {
        let cash = parseFloat(prompt(`Total is $${total}. Enter cash amount:`));

        if (cash >= total) 
        {
            alert(`Payment successful! Your balance: $${(cash - total).toFixed(2)}`);
        } 
        
        else 
        {
            alert("Not enough cash. Payment failed.");
            return;
        }

    } 
    
    else if (paymentMethod === "gpay") 
    {
        let pin = prompt("Enter your GPay PIN:");

        if (pin === "1234") 
        {
            alert("Payment successful via GPay");
        } 
        
        else 
        {
            alert("Incorrect PIN. Payment failed.");
            return;
        }
    } 
    
    else if (paymentMethod === "card") 
    {
        let card = prompt("Enter last 4 digits of card:");

        if (card && card.length === 4)
        {
            alert("Payment successful by card");
        }

        else 
        {
            alert("Invalid card number. Payment failed.");
            return;
        }
    } 
       else 
        {
        alert("Invalid payment method.");
        return;
        }

    alert("Thank you for your purchase!");
    cart = [];
    discount = 0;
    document.getElementById("discountCode").value = "";
    document.getElementById("discountMessage").textContent = "";
    updateCart();
}
