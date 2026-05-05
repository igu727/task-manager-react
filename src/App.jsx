import { useState, useEffect } from 'react'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [nome, setNome] = useState("")
  const [data, setData] = useState("")

  useEffect(() => {
    const salvas = localStorage.getItem("dados")
    if (salvas) setTarefas(JSON.parse(salvas))
  }, [])

  useEffect(() => {
    localStorage.setItem("dados", JSON.stringify(tarefas))
  }, [tarefas])

  function add(e) {
    e.preventDefault()
    const nova = { id: Date.now(), nome, data, feito: false }
    setTarefas([...tarefas, nova])
    setNome(""); setData("")
  }

  function concluir(id) {
    const novaLista = tarefas.map(t => t.id === id ? { ...t, feito: !t.feito } : t)
    setTarefas(novaLista)
  }

  function excluir(id) {
    setTarefas(tarefas.filter(t => t.id !== id))
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Meu Gerenciador</h2>
      
      <form onSubmit={add}>
        <input value={nome} onChange={e => setNome(e.target.value)} placeholder="Tarefa" required />
        <input type="date" value={data} onChange={e => setData(e.target.value)} required />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tarefas.map(t => (
          <li key={t.id} style={{ marginTop: '10px' }}>
            <span style={{ textDecoration: t.feito ? 'line-through' : 'none' }}>
              {t.nome} ({t.data})
            </span>
            <button onClick={() => concluir(t.id)}>Ok</button>
            <button onClick={() => excluir(t.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
