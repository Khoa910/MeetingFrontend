import StaggeredMenu from './StaggeredMenu';
import { useState, useEffect } from "react";
import { useAuth } from "../services/AuthContext";
import { useLocation } from "react-router-dom";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, logout } = useAuth();
    const location = useLocation();

    const menuItems = user ? [
        { label: 'Danh sách lịch họp', ariaLabel: 'Go to home page', link: '/' },
        { label: 'Lịch họp đã xác nhận', ariaLabel: 'Learn about us', link: '/about' },
    ] : [];

        const loginItems = user ? [
        { label: `${user.nameEmployee}`, link: '/profile' },
        { label: 'Đăng xuất',
            link: 'sign-in',
            onClick: () => {
                logout();
                setIsMenuOpen(false);
            }
        }
    ]: [];

    return (
        <div className={`fixed top-0 left-0 right-0 h-screen flex items-center justify-between px-4 shadow z-50 ${isMenuOpen ? 'w-screen' : 'w-0'}`}>
            <StaggeredMenu
                position="left"
                items={menuItems}
                socialItems={loginItems}
                displaySocials={true}
                displayItemNumbering={false}
                menuButtonColor="#000"
                openMenuButtonColor="#000"
                changeMenuColorOnOpen={true}
                colors={['#B19EEF', '#5227FF']}
                accentColor="#ff6b6b"
                onMenuOpen={() => setIsMenuOpen(true)}
                onMenuClose={() => setIsMenuOpen(false)}
            />
        </div>
    );
}

export default Navbar;