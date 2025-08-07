// "use client";
// import { useEffect, useState } from "react";
// import { useAuth } from "./AuthProvider";
// import { useToast } from "./Toast";

// const UserPage = () => {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [editingUser, setEditingUser] = useState(null);
//     const [formData, setFormData] = useState({ password: "", email: "", age: "" });

//     const { user, logout, login } = useAuth();
//     const { showToast } = useToast();

//     const isAdmin = user?.role === "admin";

//     useEffect(() => {
//         fetch("/api/users")
//             .then((res) => res.json())
//             .then((data) => {
//                 setUsers(data);
//                 setLoading(false);
//             })
//             .catch((err) => {
//                 console.error("Lỗi fetch user:", err);
//                 setLoading(false);
//             });
//     }, []);

//     const onlineUser = JSON.parse(localStorage.getItem("user"));

//     const handleDelete = async (uid) => {
//         const res = await fetch("/api/users", {
//             method: "DELETE",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ uid }),
//         });

//         if (res.ok) {
//             const updated = users.filter((u) => u.uid !== uid);
//             setUsers(updated);
//             showToast("Đã xoá tài khoản", "success");

//             if (uid === user.uid) logout();
//         } else {
//             showToast("Xoá thất bại", "error");
//         }
//     };

//     const handleUpdateUser = async (targetUser) => {
//         if (formData.password && formData.password.length < 6) {
//             showToast("Mật khẩu phải ít nhất 6 ký tự", "error");
//             return;
//         }

//         const updated = users.map((u) =>
//             u.uid === targetUser.uid
//                 ? {
//                       ...u,
//                       password: formData.password ? formData.password : u.password,
//                       email: formData.email,
//                       age: parseInt(formData.age) || 0,
//                   }
//                 : u
//         );

//         const res = await fetch("/api/users", {
//             method: "PUT",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(updated),
//         });

//         if (res.ok) {
//             setUsers(updated);
//             setEditingUser(null);
//             showToast("Cập nhật thành công", "success");

//             if (targetUser.uid === user.uid) {
//                 const updatedUser = {
//                     ...targetUser,
//                     ...formData,
//                     age: parseInt(formData.age) || 0,
//                     password: formData.password || targetUser.password,
//                 };
//                 localStorage.setItem("user", JSON.stringify(updatedUser));
//                 login(updatedUser);
//             }
//         } else {
//             showToast("Cập nhật thất bại", "error");
//         }
//     };

//     const visibleUsers = isAdmin ? users : users.filter((u) => u.uid === user.uid);

//     if (loading) return <p>Đang tải...</p>;

//     return (
//         <div className="p-4 min-h-screen bg-white">
//             <h1 className="text-xl font-bold mb-4">Quản lý tài khoản {isAdmin && <span className="text-sm text-gray-500">(Admin)</span>}</h1>

//             <table className="w-full border border-gray-300 text-left text-sm">
//                 <thead>
//                     <tr className="bg-gray-100">
//                         <th className="p-2 border">UID</th>
//                         <th className="p-2 border">Username</th>
//                         <th className="p-2 border">Email</th>
//                         <th className="p-2 border">Tuổi</th>
//                         <th className="p-2 border">Vai trò</th>
//                         <th className="p-2 border">Trạng thái</th>
//                         <th className="p-2 border">Hành động</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {visibleUsers.map((u) => (
//                         <tr key={u.uid} className="hover:bg-gray-50">
//                             <td className="p-2 border">{u.uid}</td>
//                             <td className="p-2 border">{u.username}</td>
//                             <td className="p-2 border">
//                                 {editingUser === u.uid ? (
//                                     <input
//                                         type="email"
//                                         className="border rounded px-2 py-1 w-full"
//                                         value={formData.email}
//                                         onChange={(e) => setFormData((f) => ({ ...f, email: e.target.value }))}
//                                     />
//                                 ) : (
//                                     u.email || "-"
//                                 )}
//                             </td>
//                             <td className="p-2 border">
//                                 {editingUser === u.uid ? (
//                                     <input
//                                         type="number"
//                                         className="border rounded px-2 py-1 w-16"
//                                         value={formData.age}
//                                         onChange={(e) => setFormData((f) => ({ ...f, age: e.target.value }))}
//                                     />
//                                 ) : (
//                                     u.age || "-"
//                                 )}
//                             </td>
//                             <td className="p-2 border">{u.role}</td>
//                             <td className="p-2 border">
//                                 {onlineUser?.uid === u.uid ? <span className="text-green-600">Online</span> : <span className="text-gray-500">Offline</span>}
//                             </td>
//                             <td className="p-2 border space-x-2">
//                                 {editingUser === u.uid ? (
//                                     <>
//                                         <input
//                                             type="password"
//                                             className="border px-2 py-1 text-sm"
//                                             placeholder="Mật khẩu mới (tuỳ chọn)"
//                                             value={formData.password}
//                                             onChange={(e) => setFormData((f) => ({ ...f, password: e.target.value }))}
//                                         />
//                                         <button className="text-blue-600" onClick={() => handleUpdateUser(u)}>
//                                             Lưu
//                                         </button>
//                                         <button
//                                             className="text-gray-500"
//                                             onClick={() => {
//                                                 setEditingUser(null);
//                                                 setFormData({ password: "", email: "", age: "" });
//                                             }}
//                                         >
//                                             Huỷ
//                                         </button>
//                                     </>
//                                 ) : (
//                                     <>
//                                         {(isAdmin || u.uid === user.uid) && (
//                                             <button
//                                                 className="text-blue-600"
//                                                 onClick={() => {
//                                                     setEditingUser(u.uid);
//                                                     setFormData({
//                                                         password: "",
//                                                         email: u.email || "",
//                                                         age: u.age?.toString() || "",
//                                                     });
//                                                 }}
//                                             >
//                                                 Sửa
//                                             </button>
//                                         )}
//                                         {(isAdmin || u.uid === user.uid) && (
//                                             <button className="text-red-600" onClick={() => handleDelete(u.uid)}>
//                                                 Xoá
//                                             </button>
//                                         )}
//                                     </>
//                                 )}
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default UserPage;
"use client";
import { useEffect, useState } from "react";
import { useAuth } from "./AuthProvider";
import { useToast } from "./Toast";

const UserPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({ email: "", age: "", password: "" });

    const { user, logout, login } = useAuth();
    const { showToast } = useToast();

    const isAdmin = user?.role === "admin";

    useEffect(() => {
        fetch("/api/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Lỗi fetch user:", err);
                setLoading(false);
            });
    }, []);

    const handleUpdate = async () => {
        if (formData.password && formData.password.length < 6) {
            showToast("Mật khẩu phải ít nhất 6 ký tự", "error");
            return;
        }

        const updatedUsers = users.map((u) =>
            u.uid === user.uid
                ? {
                      ...u,
                      email: formData.email,
                      age: parseInt(formData.age) || 0,
                      password: formData.password ? formData.password : u.password,
                  }
                : u
        );

        const res = await fetch("/api/users", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedUsers),
        });

        if (res.ok) {
            const updatedUser = updatedUsers.find((u) => u.uid === user.uid);
            setUsers(updatedUsers);
            login(updatedUser);
            localStorage.setItem("user", JSON.stringify(updatedUser));
            showToast("Cập nhật thông tin thành công", "success");
            setEditing(false);
            setFormData({ email: "", age: "", password: "" });
        } else {
            showToast("Cập nhật thất bại", "error");
        }
    };

    const handleDelete = async (uid) => {
        const res = await fetch("/api/users", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ uid }),
        });

        if (res.ok) {
            const updated = users.filter((u) => u.uid !== uid);
            setUsers(updated);
            showToast("Đã xoá tài khoản", "success");
            if (uid === user.uid) logout();
        } else {
            showToast("Xoá thất bại", "error");
        }
    };

    if (loading) return <p className="p-4">Đang tải...</p>;

    return (
        <div className="p-6 space-y-8 bg-white min-h-screen">
            <div className="border rounded p-4 shadow">
                <h2 className="text-lg font-bold mb-3">Tài khoản của bạn</h2>
                <div className="space-y-2 text-sm">
                    <p>
                        <strong>UID:</strong> {user.uid}
                    </p>
                    <p>
                        <strong>Username:</strong> {user.username}
                    </p>
                    <p>
                        <strong>Email:</strong>{" "}
                        {editing ? (
                            <input
                                className="border px-2 py-1 rounded text-sm"
                                value={formData.email}
                                onChange={(e) => setFormData((f) => ({ ...f, email: e.target.value }))}
                            />
                        ) : (
                            user.email || "-"
                        )}
                    </p>
                    <p>
                        <strong>Tuổi:</strong>{" "}
                        {editing ? (
                            <input
                                type="number"
                                className="border px-2 py-1 rounded text-sm w-16"
                                value={formData.age}
                                onChange={(e) => setFormData((f) => ({ ...f, age: e.target.value }))}
                            />
                        ) : (
                            user.age || "-"
                        )}
                    </p>
                    <p>
                        <strong>Role:</strong> {user.role}
                    </p>
                </div>

                <div className="mt-4 space-x-2">
                    {editing ? (
                        <>
                            <input
                                type="password"
                                placeholder="Mật khẩu mới (tuỳ chọn)"
                                className="border px-2 py-1 rounded text-sm"
                                value={formData.password}
                                onChange={(e) => setFormData((f) => ({ ...f, password: e.target.value }))}
                            />
                            <button className="text-blue-600" onClick={handleUpdate}>
                                Lưu
                            </button>
                            <button
                                className="text-gray-500"
                                onClick={() => {
                                    setEditing(false);
                                    setFormData({ email: "", age: "", password: "" });
                                }}
                            >
                                Huỷ
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                className="text-blue-600"
                                onClick={() => {
                                    setEditing(true);
                                    setFormData({
                                        email: user.email || "",
                                        age: user.age?.toString() || "",
                                        password: "",
                                    });
                                }}
                            >
                                Sửa thông tin
                            </button>
                            <button className="text-red-600" onClick={() => handleDelete(user.uid)}>
                                Xoá
                            </button>
                        </>
                    )}
                </div>
            </div>

            {isAdmin && (
                <div>
                    <h2 className="text-lg font-bold mb-2">Danh sách tất cả tài khoản</h2>
                    <table className="w-full border border-gray-300 text-left text-sm">
                        <thead>
                            <tr className="bg-gray-100">
                                <th className="p-2 border">UID</th>
                                <th className="p-2 border">Username</th>
                                <th className="p-2 border">Email</th>
                                <th className="p-2 border">Tuổi</th>
                                <th className="p-2 border">Role</th>
                                <th className="p-2 border">Hành động</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u.uid} className="hover:bg-gray-50">
                                    <td className="p-2 border">{u.uid}</td>
                                    <td className="p-2 border">{u.username}</td>
                                    <td className="p-2 border">{u.email || "-"}</td>
                                    <td className="p-2 border">{u.age || "-"}</td>
                                    <td className="p-2 border">{u.role}</td>
                                    <td className="p-2 border">
                                        <button className="text-red-600" onClick={() => handleDelete(u.uid)}>
                                            Xoá
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default UserPage;
