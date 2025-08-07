"use client";
import { createContext, useContext, useEffect, useState, useRef } from "react";
import Login from "./Login";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const logoutTimerRef = useRef(null);
    const sessionIdRef = useRef(null);

    useEffect(() => {
        if (!sessionIdRef.current) {
            sessionIdRef.current = Date.now() + "-" + Math.random().toString(36).substr(2, 9);
        }
    }, []);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        const storedSession = localStorage.getItem("activeSession");

        if (storedUser) {
            const userData = JSON.parse(storedUser);
            setUser(userData);

            if (!storedSession || storedSession !== sessionIdRef.current) {
                localStorage.setItem("activeSession", sessionIdRef.current);

                localStorage.setItem(
                    "loginEvent",
                    JSON.stringify({
                        timestamp: Date.now(),
                        sessionId: sessionIdRef.current,
                        user: userData,
                    })
                );
            }
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        const handleStorage = (e) => {
            if (e.key === "user") {
                const newUser = e.newValue ? JSON.parse(e.newValue) : null;

                if (!newUser) {
                    setUser(null);
                    clearTimeout(logoutTimerRef.current);
                } else if (user && newUser.username !== user.username) {
                    logout();
                    alert("Tài khoản khác đã đăng nhập. Tự động đăng xuất.");
                }
            }
            if (e.key === "activeSession") {
                const newActiveSession = e.newValue;
                if (newActiveSession && newActiveSession !== sessionIdRef.current && user) {
                    logout();
                    alert("Tài khoản đã đăng nhập ở tab khác. Tự động đăng xuất.");
                }
            }

            if (e.key === "loginEvent") {
                const loginEvent = JSON.parse(e.newValue);
                if (loginEvent.sessionId !== sessionIdRef.current) {
                    if (user) {
                        if (loginEvent.user.username !== user.username) {
                            logout();
                            alert("Tài khoản khác đã đăng nhập. Tự động đăng xuất.");
                        } else {
                            logout();
                            alert("Tài khoản đã đăng nhập ở tab khác. Tự động đăng xuất.");
                        }
                    }
                }
            }
        };

        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, [user]);

    useEffect(() => {
        const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];

        const resetTimer = () => {
            if (logoutTimerRef.current) {
                clearTimeout(logoutTimerRef.current);
            }

            logoutTimerRef.current = setTimeout(() => {
                logout();
                alert("Không hoạt động trong 30 giây. Đã tự động đăng xuất.");
            }, 30000);
        };

        if (user) {
            events.forEach((event) => {
                window.addEventListener(event, resetTimer, { passive: true });
            });
            resetTimer();
        }

        return () => {
            events.forEach((event) => {
                window.removeEventListener(event, resetTimer);
            });
            if (logoutTimerRef.current) {
                clearTimeout(logoutTimerRef.current);
            }
        };
    }, [user]);

    useEffect(() => {
        const handleBeforeUnload = () => {
            const activeSession = localStorage.getItem("activeSession");
            if (activeSession === sessionIdRef.current) {
                localStorage.removeItem("activeSession");
            }
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, []);

    const login = (userData) => {
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("activeSession", sessionIdRef.current);

        localStorage.setItem(
            "loginEvent",
            JSON.stringify({
                timestamp: Date.now(),
                sessionId: sessionIdRef.current,
                user: userData,
            })
        );

        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem("user");
        const activeSession = localStorage.getItem("activeSession");
        if (activeSession === sessionIdRef.current) {
            localStorage.removeItem("activeSession");
        }

        localStorage.setItem(
            "logoutEvent",
            JSON.stringify({
                timestamp: Date.now(),
                sessionId: sessionIdRef.current,
            })
        );

        setUser(null);
        if (logoutTimerRef.current) {
            clearTimeout(logoutTimerRef.current);
        }
    };

    const value = {
        user,
        login,
        logout,
        isAuthenticated: !!user,
    };

    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    return <AuthContext.Provider value={value}>{user ? children : <Login />}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("Error");
    }
    return context;
};
