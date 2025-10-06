import { Outlet, Navigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../services/AuthContext";

const MainLayout = () => {
    const { user, loading } = useAuth();
    const location = useLocation();

    // Show loading while checking authentication
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-lg">Loading...</div>
            </div>
        );
    }

    // Public routes - accessible without login
    const publicRoutes = ['/sign-in', '/forgot-password', '/reset-password'];
    const isPublicRoute = publicRoutes.includes(location.pathname);

    // If user is not logged in and trying to access protected route, redirect to login
    if (!user && !isPublicRoute) {
        return <Navigate to="/sign-in" state={{ from: location }} replace />;
    }

    // If user is logged in and trying to access login page, redirect to home
    if (user && location.pathname === '/sign-in') {
        return <Navigate to="/" replace />;
    }

    // For public routes (login, forgot-password), don't show navbar
    if (isPublicRoute) {
        return <Outlet />;
    }

    return (
        <div className="relative">
            {/* Navbar cố định - chỉ hiển thị khi đã login */}
            <div className='px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64'>
                <Navbar />
            </div>

            {/* Nội dung chính */}
            <div className="w-full px-4 md:px-4 lg:px-8 xl:px-16">
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;