import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { getAdminData } from "../../lib/admin-auth"

export default async function DashboardPage(){
    const cookieStore = await cookies()
    const authToken = cookieStore.get("better-auth.session_data")

    // to check if token exist or not, if not exist then redirect to login page
    if(!authToken){
        redirect("/login")
    }

    const token = authToken?.value
    const response = await getAdminData(token)

    // if response is not exist then redirect to home page
    if(response.role!=="admin"){
        redirect("/")
    }

    return(
        <h1>Welcome</h1>
    )
}
