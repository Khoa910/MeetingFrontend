import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
    return (
        <div className="relative">
            {/* Navbar cố định */}
            <div className='px4 md:px-8 lg:px-16 xl:px-32 2xl:px-64'>
                <Navbar />
            </div>

            {/* Nội dung chính */}
            <div className="px-4 pt-16 md:pt-28 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;