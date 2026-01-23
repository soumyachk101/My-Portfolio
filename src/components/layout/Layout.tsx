import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <main className="min-h-screen bg-primary text-text-primary font-body overflow-x-hidden selection:bg-accent-cyan selection:text-primary">
            {/* Navbar will go here */}

            <Outlet />

            {/* Footer will go here */}
        </main>
    );
};

export default Layout;
