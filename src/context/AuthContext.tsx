import { createContext, useContext, useState, useEffect } from 'react'
import type {ReactNode} from 'react'
import type { User } from '../types/User'

interface AuthContextType {
  currentUser: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);  

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('currentUser')
    return storedUser ? JSON.parse(storedUser) : null
  })

  useEffect(() => {
    localStorage.setItem('currentUser', JSON.stringify(currentUser))
  }, [currentUser])

  const login = (email: string, password: string): boolean => {
    // In real app: query backend.
    // For now: dummy.
    if (email === 'test@example.com' && password === '123') {
      setCurrentUser({ id: '1', email, password })
      return true
    }
    return false
  }

  const logout = () => setCurrentUser(null)

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be inside AuthProvider')
  return context
}




