import './App.css'
import { Navbar, Card, Counter } from './components'

const FAKE_PRODUCTS = [
  { title: 'Caderno Pontilhado', description: 'Capa dura, 120 páginas, A5.', price: 'R$ 29,90' },
  { title: 'Caneta Gel 0.5', description: 'Azul escuro, fluxo suave.', price: 'R$ 7,50' },
  { title: 'Marca-texto Pastel', description: 'Caixa com 6 cores.', price: 'R$ 34,90' },
  { title: 'Planner 2025', description: 'Visão mensal e semanal.', price: 'R$ 49,90' },
  { title: 'Mochila Simples', description: 'Compartimento único, leve.', price: 'R$ 89,00' },
  { title: 'Garrafa 500ml', description: 'Inox, térmica.', price: 'R$ 59,90' },
]

function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-xl font-semibold text-slate-900 mb-4">Produtos</h1>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FAKE_PRODUCTS.map((p, i) => (
            <Card key={i} {...p} />
          ))}
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">Contagem</h2>
          <Counter />
        </section>
      </main>
    </div>
  )
}

export default App
