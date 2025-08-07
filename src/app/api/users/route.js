import { promises as fs } from "fs";
import path from "path";

const dbPath = path.join(process.cwd(), "src/app/api/users/db.json");

async function readUsers() {
    const data = await fs.readFile(dbPath, "utf8");
    return JSON.parse(data);
}

async function writeUsers(data) {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), "utf8");
}

export async function GET() {
    const users = await readUsers();
    return Response.json(users);
}

export async function PUT(req) {
    try {
        const updatedUsers = await req.json();
        await writeUsers(updatedUsers);
        return Response.json({ message: "Đã cập nhật danh sách user" });
    } catch (err) {
        return Response.json({ error: err.message }, { status: 500 });
    }
}

export async function DELETE(req) {
    try {
        const { uid } = await req.json();
        const users = await readUsers();

        const updated = users.filter((u) => u.uid !== uid);
        if (updated.length === users.length) {
            return Response.json({ error: "Không tìm thấy user" }, { status: 404 });
        }

        await writeUsers(updated);
        return Response.json({ message: "Đã xoá user", uid });
    } catch (err) {
        return Response.json({ error: err.message }, { status: 500 });
    }
}
