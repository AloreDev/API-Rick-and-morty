
interface User {
   id: number
   name: string
   lastName: string
   document: string
}

export const users:User[] = [
   {
      id: 1,
      name: 'Alejandro',
      lastName: 'Orozco',
      document: '123456789',
   },
   {
      id: 2,
      name: 'María',
      lastName: 'Gómez',
      document: '987654321',
   },
   {
      id: 3,
      name: 'Carlos',
      lastName: 'Rodríguez',
      document: '555555555',
   },
]
