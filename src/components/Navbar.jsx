import StaggeredMenu from './StaggeredMenu';
import { useState } from "react";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuItems = [
        { label: 'Danh sách lịch họp', ariaLabel: 'Go to home page', link: '/' },
        { label: 'Lịch họp đã xác nhận', ariaLabel: 'Learn about us', link: '/about' },
        { label: 'Login', ariaLabel: 'Get in touch', link: '/contact' }
    ];

        const loginItems = [
        { label: 'Thông tin tài khoản', link: 'https://twitter.com' },
        { label: 'Đăng xuất', link: 'https://github.com' }
    ];

    return (
        <div className={`fixed top-0 left-0 right-0 h-screen flex items-center justify-between px-4 shadow ${isMenuOpen ? 'w-screen' : 'w-0'}`}>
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
                onMenuOpen={() => console.log('Menu opened')}
                onMenuClose={() => console.log('Menu closed')}
            />
        </div>
    );
}

export default Navbar;