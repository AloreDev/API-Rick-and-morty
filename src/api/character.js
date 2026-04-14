
const BASE_URL = 'https://rickandmortyapi.com/api'

export const getCharacters = async() => {
   try {
      const response = await fetch(`${BASE_URL}/character`)
      if(!response.ok) throw new Error('Error al solicitar solicitud a API en character')

      const { results } = await response.json()
      return results
   } catch (error) {
      console.error(error)
      return []
   }
}
