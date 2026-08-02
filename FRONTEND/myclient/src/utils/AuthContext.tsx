import React, { createContext, useContext } from 'react'
import type { Token, User } from '../types/user'

type AuthContextType = {
    user: User | null;
    setProfile: (user: User) => void;
    logout: () => void;
    storeAccessToken: (token: Token) => void;
    isAuthenticated: () => boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);


function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = React.useState<User | null>(null)


    React.useEffect(() => {


        if(localStorage.getItem('user')){
            const persistingUser = JSON.parse(localStorage.getItem('user') as string)

            setUser(persistingUser)
        }
    }, [])
    
    const isAuthenticated = (): boolean => {

        const isLogged = user ? true : false

        return isLogged
    }

    const setProfile = (loggedInUser: User) => {

        if(!user && loggedInUser) {
            setUser(loggedInUser)
            localStorage.setItem('user', JSON.stringify(loggedInUser))
        }


    }

    const storeAccessToken = (tokenPair: Token) => {

        if (tokenPair) {
            localStorage.setItem('access', tokenPair.access)
            localStorage.setItem('refresh', tokenPair.refresh)
        }
    }

    const logout = () => {
        
        setUser(null)
        localStorage.removeItem('user')
        localStorage.removeItem('access')
        localStorage.removeItem('refresh')

    }

    return (
        <AuthContext.Provider value={{
            user,
            setProfile,
            logout,
            storeAccessToken,
            isAuthenticated,
        }} >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;

export const useAuth = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error('useAuth must be used withing an AuthProvider.')
    }

    return context
}