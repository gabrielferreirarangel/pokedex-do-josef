import { useEffect, useRef, useState, useMemo} from 'react'
import './app.scss'

function App() {
  const inputRef = useRef()
const [dados, setDados] = useState(null)
  
  const buscar = () => {
  const nome = inputRef.current.value
  if(nome === '.'){
    return
  }

  fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`)
    .then(res => res.json())
    .then(data => setDados(data))
}

  const tipos = useMemo(() => {
  return dados?.types.map(t => t.type.name) || []
}, [dados])

const habilidades = useMemo(() => {
  return dados?.abilities.map(a => a.ability.name) || []
}, [dados])

  return (
    <>
    <h1>Buscar Pokemon</h1>
    <input ref={inputRef}/>
    <button onClick={buscar}>Buscar</button>

    {dados && (
      <div className='Pokemon'>
        <h2>{dados.name}</h2>
        <img src={dados.sprites.front_default} width={200}/>
        <img src={dados.sprites.back_default} width={200}/>
        <div className='tipo'>
          {tipos.map(t => <p key={t}>{t}</p>)}
        </div>
        <div className='habilidades'>
        {habilidades.map(h => <p key={h}>{h}</p>)}
        </div>
      </div>
    )}
    </>
  )
}

export default App
