import React, { createContext, useContext, useEffect, useState } from 'react'
import { initializeApp } from 'firebase/app'
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged } from 'firebase/auth'


const firebaseConfig = {
apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
appId: import.meta.env.VITE_FIREBASE_APP_ID
}


const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const provider = new GoogleAuthProvider()


const AuthContext = createContext()


export const AuthProvider = ({ children }) => {
const [user, setUser] = useState(null)
const [loading, setLoading] = useState(true)


useEffect(() => {
const unsub = onAuthStateChanged(auth, u => {
setUser(u)
setLoading(false)
})
return () => unsub()
}, [])


const signInWithGoogle = async () => {
try {
await signInWithPopup(auth, provider)
// after popup, you should send user to server to issue JWT if needed
} catch (err) {
console.error('Google sign in error', err)
}
}


const logout = async () => {
try {
await auth.signOut()
localStorage.removeItem('accessToken')
setUser(null)
} catch (err) {
console.error(err)
}
}


return (
<AuthContext.Provider value={{ user, loading, signInWithGoogle, logout }}>
{children}
</AuthContext.Provider>
)
}


export const useAuth = () => useContext(AuthContext)