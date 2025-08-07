"use client";
import { useAuth } from "./AuthProvider";
import { useState } from "react";
import { useToast } from "./Toast";
import { useRouter } from "next/navigation";
const Login = () => {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [userNameError, setUserNameError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const { showToast } = useToast();
    const { login } = useAuth();
    const router = useRouter();

    const handleLogin = () => {
        if (!userName) {
            setUserNameError(true);
            return;
        }
        if (!password) {
            setPasswordError(true);
            return;
        }
        fetch("/api/users")
            .then((res) => res.json())
            .then((userData) => {
                const user = userData.find((user) => user.username === userName);

                if (!user) {
                    showToast("Tài khoản không tồn tại", "error");
                    return;
                }

                if (user.password !== password) {
                    showToast("Mật khẩu không chính xác", "error");
                    return;
                }

                login(user);
                showToast("Đăng nhập thành công!", "success");
                router.push("/home");
            })
            .catch((err) => {
                showToast("Lỗi server", "error");
            });
    };
    const forgotPassword = () => {
        showToast("Đã ấn nút quên mật khẩu", "success");
    };
    const signUp = () => {
        showToast("Đã ấn nút đăng kí", "success");
    };
    return (
        <div className="w-full bg-[url('/bg2.jpg')] bg-cover bg-center h-screen flex items-center justify-center">
            <div className="w-full max-w-[480px] flex flex-col items-center p-5 border border-opacity-30 bg-white/60 backdrop-blur-md rounded-lg shadow-lg">
                <p className="text-xl mb-8 font-bold">Đăng nhập tài khoản</p>
                <div className="w-full flex flex-col items-center gap-2">
                    <div className="w-full flex flex-col ">
                        <label className="w-fit text-sm" htmlFor="user-name">
                            Tên đăng nhập
                        </label>
                        <input
                            id="user-name"
                            className=" focus:border-blue-400 w-full bg-gray-100 border border-gray-200  outline-none text-base p-2 rounded-md"
                            type="text"
                            name="user name"
                            onChange={(e) => {
                                setUserNameError(false);
                                setUserName(e.target.value.trim());
                            }}
                        />
                        {userNameError && <p className="text-red-500 text-xs">Tên người dùng không được để trống</p>}
                    </div>
                    <div className="w-full flex flex-col ">
                        <label className="w-fit text-sm" htmlFor="password">
                            Mật khẩu
                        </label>
                        <input
                            id="password"
                            className="focus:border-blue-400 w-full bg-gray-100 border border-gray-200 outline-none text-base p-2 rounded-md"
                            type="password"
                            name="password"
                            onChange={(e) => {
                                setPasswordError(false);
                                setPassword(e.target.value.trim());
                            }}
                        />
                        {passwordError && <p className="text-red-500 text-xs">Mật khẩu không được để trống</p>}
                        <div className="w-full flex justify-end">
                            <button onClick={forgotPassword} className=" w-fit text-orange-500 underline underline-offset-1 text-xs mt-2 ">
                                Quên mật khẩu ?
                            </button>
                        </div>
                    </div>
                </div>
                <div className="w-full mt-5">
                    <button onClick={handleLogin} className="w-full h-10 rounded-md bg-blue-600 text-white hover:bg-blue-500 transition-all">
                        Đăng nhập
                    </button>
                    <div className="w-full flex justify-center ">
                        <button onClick={signUp} className="text-green-500 underline underline-offset-1 text-xs mt-2 transform hover:scale-105 transition-transform">
                            Đăng kí tài khoản mới
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
