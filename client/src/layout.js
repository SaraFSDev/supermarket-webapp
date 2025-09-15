import { Outlet } from "react-router-dom"
import Naviage from "./navigate";

const Layout = () => {
    return <div className="page">
        <header><Naviage/></header>
        < main>
            <Outlet/>
        </main>
    </div>
}
export default Layout;