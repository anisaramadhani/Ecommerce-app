import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/api';
import Loading from '../components/Loading';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams(); // ambil ID dari URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addItem } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Detail Produk</h2>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <img
          src={product.image}
          alt={product.title}
          style={{ width: '300px', objectFit: 'contain' }}
        />

        <div>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <h4>${product.price}</h4>

          <button
            onClick={() => addItem(product)}
            style={{
              padding: '0.5rem 1rem',
              background: '#27AE60',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            + Keranjang
          </button>
        </div>
      </div>
    </div>
  );
}