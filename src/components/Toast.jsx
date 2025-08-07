"use client";
import { createContext, useContext, useState } from "react";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toast, setToast] = useState({
        show: false,
        message: "",
        type: "success",
    });

    const showToast = (message, type = "success", duration = 3000) => {
        setToast({ show: true, message, type });

        setTimeout(() => {
            setToast({ show: false, message: "", type });
        }, duration);
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {toast.show && (
                <div
                    className={`fixed top-5 left-1/2 -translate-x-1/2 ${
                        toast.type === "error" ? "bg-red-500" : "bg-green-500"
                    } text-white px-4 py-2 rounded shadow-lg z-50`}
                >
                    {toast.message}
                </div>
            )}
        </ToastContext.Provider>
    );
};

export const useToast = () => useContext(ToastContext);
