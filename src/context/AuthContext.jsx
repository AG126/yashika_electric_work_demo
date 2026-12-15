import { createContext, useContext, useState, useCallback } from 'react'
import { ADMIN } from '../config.js'

const AuthContext = createContext(null)
const KEY = 'yew_admin'

function readStored() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function AuthProvider({ children }) {
  const [loggedIn, setLoggedIn] = useState(readStored)

  // DEMO ONLY: replace with a real API call.
  const verify = useCallback((mobile, password) => mobile.trim() === ADMIN.mobile && password === ADMIN.password, [])

  const login = useCallback((mobile, password) => {
    const ok = verify(mobile, password)
    if (ok) {
      setLoggedIn(true)
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* ignore */
      }
    }
    return ok
  }, [verify])

  const logout = useCallback(() => {
    setLoggedIn(false)
    try {
      sessionStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
  }, [])

  return <AuthContext.Provider value={{ loggedIn, verify, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
