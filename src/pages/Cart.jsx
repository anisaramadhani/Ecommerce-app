// src/pages/Cart.jsx 
import { useCart } from '../context/CartContext'; 
 
export default function Cart() { 
  const { 
    items, 
    totalPrice, 
    removeItem, 
    clearCart, 
    increaseQty, 
    decreaseQty 
  } = useCart(); 
 
  if (items.length === 0) { 
    return ( 
      <div style={{ textAlign: 'center', padding: '3rem' }}> 
        <h2>Keranjang Kosong</h2> 
        <p>Belum ada produk di keranjang Anda.</p> 
      </div> 
    ); 
  } 
 
  return ( 
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}> 
      <h2>Keranjang Belanja</h2> 

      {items.map((item) => ( 
        <div key={item.id} style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '1rem', 
          padding: '1rem', 
          borderBottom: '1px solid #eee', 
        }}> 

          <img 
            src={item.image} 
            alt={item.title} 
            style={{ width: '60px', height: '60px', objectFit: 'contain' }} 
          /> 

          <div style={{ flex: 1 }}> 
            <h4 style={{ margin: '0 0 0.25rem' }}>{item.title}</h4> 

            <p style={{ margin: 0, color: '#666' }}> 
              ${item.price.toFixed(2)} 
            </p> 

            {/* ✅ QUANTITY CONTROL */}
            <div style={{ marginTop: '0.5rem' }}>
              <button 
                onClick={() => decreaseQty(item.id)}
                style={{ padding: '0.2rem 0.5rem' }}
              >
                -
              </button>

              <span style={{ margin: '0 10px' }}>
                {item.quantity}
              </span>

              <button 
                onClick={() => increaseQty(item.id)}
                style={{ padding: '0.2rem 0.5rem' }}
              >
                +
              </button>
            </div>
          </div> 

          {/* TOTAL PER ITEM */}
          <p style={{ fontWeight: 'bold' }}> 
            ${(item.price * item.quantity).toFixed(2)} 
          </p> 

          {/* HAPUS */}
          <button 
            onClick={() => removeItem(item.id)} 
            style={{ 
              background: '#e74c3c', 
              color: 'white', 
              border: 'none', 
              padding: '0.5rem', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          > 
            Hapus 
          </button> 
        </div> 
      ))} 

      <div style={{ marginTop: '1.5rem', textAlign: 'right' }}> 
        <h3>Total: ${totalPrice.toFixed(2)}</h3> 

        <button 
          onClick={clearCart} 
          style={{ 
            padding: '0.5rem 1rem', 
            background: '#27AE60', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            fontSize: '0.9rem', 
            cursor: 'pointer', 
          }}
        > 
          Checkout 
        </button> 
      </div> 
    </div> 
  ); 
}