import { LoginRequest } from "./type/login";

export async function loginAdmin(loginData: LoginRequest) {
    const res = await fetch(`/api/login`, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(loginData)
    })
    if (!res.ok) {
        throw new Error("Unauthorized");
    }
    const data = await res.json();
    return data;
}