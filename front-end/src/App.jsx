
import { useCharacters } from './hooks/useCharacters'
import { CharacterCard } from './component/CharacterCard'
import './App.css'

function App() {
  const { characters, loading } = useCharacters()

  if(loading) return <span>Cargando personajes ...</span>

  return (
    <div className='container'>
      {
        characters.map((char) => (
          <CharacterCard key={char.id} {...char}/>
        ))
      }
    </div>
  )
}

export default App
