import {
    createContext,
    useContext,
    useState
} from "react";

import { authService } from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            return localStorage.getItem("token")
                ? JSON.parse(localStorage.getItem("user"))
                : null;
        } catch {
            return null;
        }
    });

    const login = async (credentials) => {
        const data = await authService.login(credentials);

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);

        return data.user;
    };

    const register = async (userData) => {
        return await authService.register(userData);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                register,
                logout,
                isAuthenticated: !!user
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);