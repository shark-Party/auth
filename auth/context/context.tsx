import { StyleSheet, Text, View } from 'react-native'
import React, { createContext, ReactNode, useContext, useState } from 'react'

// create AuthContext Interface
interface AuthContextInterface {
    isAuth: boolean;
    login: () => void;
    logout: () => void;
}

// use interface to createContext 
// context is what we are able to pass around
// and declare inital values
const AuthContext = createContext<AuthContextInterface>({
    isAuth: false,
    login: () => {},
    logout: () => {},
});

// create useContext hook to make context accessable
export const useAuth = () => useContext(AuthContext)

const AuthProvider = ({children}: {children: ReactNode}) => {
    // create isAuth state to pass to context value
    const [isAuth, setIsAuth] = useState(false)

    // create login function to pass to context login
    const login = () => {
        // set isAuth to true
        setIsAuth(true)
        console.log("Logged in!")
    }

    const logout = () => {
        setIsAuth(false)
        console.log("Logged out :(")
    }

  return (
    <AuthContext.Provider value={{isAuth, login, logout}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider

const styles = StyleSheet.create({})