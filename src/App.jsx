import { useState } from 'react'

const initialMenu = [
  { id: 1, name: 'Poulet braisé', category: 'Plats', price: 12 },
  { id: 2, name: 'Tiep bou dien', category: 'Plats', price: 14 },
  { id: 3, name: 'Jus de bissap', category: 'Boissons', price: 4 },
]

export default function App() {
  const [cart, setCart] = useState([])

  const addToCart = (item) => {
    setCart((current) => [...current, item])
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <main className="app">
      <header>
        <div>
          <p className="eyebrow">BGM Restau</p>
          <h1>Votre commande</h1>
        </div>
        <div className="cart">Panier <strong>{cart.length}</strong></div>
      </header>

      <section className="menu" aria-label="Carte du restaurant">
        {initialMenu.map((item) => (
          <article className="card" key={item.id}>
            <div>
              <span>{item.category}</span>
              <h2>{item.name}</h2>
              <p>{item.price.toFixed(2)} €</p>
            </div>
            <button type="button" onClick={() => addToCart(item)}>
              Ajouter
            </button>
          </article>
        ))}
      </section>

      <aside className="summary" aria-live="polite">
        <span>Total</span>
        <strong>{total.toFixed(2)} €</strong>
      </aside>
    </main>
  )
}
