
import { useState, useEffect } from 'react'
import { getCharacters } from '../api/character'

export const useCharacters = () => {
   const [ characters, setCharacters ] = useState([])
   const [ loading, setLoading ] = useState(true)

   useEffect(() => {
      getCharacters().then((data) => {
         setCharacters(data)
         setLoading(false)
      })
   }, [])

   return { characters, loading }
}
