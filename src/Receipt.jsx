import { useState } from "react";
import "./Receipt.css";

const initialItems = [
  { id: 1, name: "Iced Coffee", qty: 2, price: 4.5 },
  { id: 2, name: "Almond Croissant", qty: 1, price: 3.75 },
  { id: 3, name: "Iced Matcha Latte", qty: 1, price: 5.25 },
];

function Receipt() {
  const [items, setItems] = useState(initialItems);
  const taxRate = 0.08;

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = items.reduce((sum, i) => sum + i.qty * i.price, 0);
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const now = new Date();

  return (
    <div className="receipt-wrap">
      <div className="receipt">
        <div className="receipt-edge receipt-edge-top" />

        <header className="receipt-header">
          <h1>AUPP CAFE</h1>
          <p>Phnom Penh, Cambodia</p>
          <p>
            {now.toLocaleDateString()} · {now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </p>
        </header>

        <div className="receipt-dashed" />

        <ul className="receipt-items">
          {items.map((item) => (
            <li key={item.id} className="receipt-line">
              <div className="receipt-line-name">
                <span>{item.name}</span>
                <div className="qty-control">
                  <button onClick={() => updateQty(item.id, -1)} aria-label={`Remove one ${item.name}`}>–</button>
                  <span className="qty-value">×{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button>
                </div>
              </div>
              <span className="receipt-leader" />
              <span className="receipt-line-price">${(item.qty * item.price).toFixed(2)}</span>
            </li>
          ))}
        </ul>

        <div className="receipt-dashed" />

        <div className="receipt-totals">
          <div className="receipt-line">
            <span>Subtotal</span>
            <span className="receipt-leader" />
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="receipt-line">
            <span>Tax ({(taxRate * 100).toFixed(0)}%)</span>
            <span className="receipt-leader" />
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="receipt-line receipt-total">
            <span>Total</span>
            <span className="receipt-leader" />
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <p className="receipt-thanks">thank you, come again!</p>

        <div className="receipt-edge receipt-edge-bottom" />
      </div>
    </div>
  );
}

export default Receipt;