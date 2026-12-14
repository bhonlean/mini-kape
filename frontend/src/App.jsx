import { useEffect, useState } from 'react'
import OrderForm from './OrderForm'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'

function App() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch(`${API_URL}/products/`)
      .then((response) => {
        if (!response.ok) throw new Error('Request failed')
        return response.json()
      })
      .then((data) => {
        setProducts(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  return (
    <main>
      <h1>Mini Kape</h1>
      {status === 'loading' && <p>Brewing the menu...</p>}
      {status === 'error' && <p>Could not load the menu. Is Django running?</p>}

      {selected ? (
        <OrderForm product={selected} apiUrl={API_URL} onBack={() => setSelected(null)} />
      ) : (
        <div className="grid">
          {products.map((product) => (
            <article className="card" key={product.id}>
              {product.image && <img src={product.image} alt={product.name} />}
              <div className="card-body">
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <strong>₱{product.price}</strong>
                <button onClick={() => setSelected(product)}>Order</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default App