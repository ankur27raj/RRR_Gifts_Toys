import { useNavigate } from 'react-router-dom';

// I need to rewrite this using Tailwind and standard HTML/React elements or a library if I installed one.
// I didn't install React Bootstrap. I installed Tailwind.
// So I will build the Header using Tailwind classes.

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useLogoutMutation } from '../slices/usersApiSlice';
import { logout } from '../slices/authSlice';
import { ShoppingCart, User, Menu, X, LogOut, Package, LayoutDashboard } from 'lucide-react';

const Header = () => {
    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [logoutApiCall] = useLogoutMutation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const logoutHandler = async () => {
        try {
            await logoutApiCall().unwrap();
            dispatch(logout());
            navigate('/login');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <header className='bg-white shadow-md sticky top-0 z-50'>
            <nav className='container mx-auto px-4 py-3'>
                <div className='flex justify-between items-center'>
                    {/* Logo */}
                    <Link to='/' className='text-2xl font-bold text-primary flex items-center gap-2'>
                        RRR Gifts&Toys
                    </Link>

                    {/* Desktop Navigation */}
                    <div className='hidden md:flex items-center space-x-6'>
                        <Link to='/cart' className='flex items-center text-gray-700 hover:text-primary transition relative'>
                            <ShoppingCart className='w-6 h-6' />
                            <span className='ml-1'>Cart</span>
                            {cartItems.length > 0 && (
                                <span className='absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center'>
                                    {cartItems.reduce((a, c) => a + c.qty, 0)}
                                </span>
                            )}
                        </Link>

                        {userInfo ? (
                            <div className='relative group'>
                                <button className='flex items-center text-gray-700 hover:text-primary transition focus:outline-none'>
                                    <User className='w-6 h-6' />
                                    <span className='ml-1'>{userInfo.name}</span>
                                </button>
                                {/* Dropdown */}
                                <div className='absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200'>
                                    <Link to='/profile' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
                                        Profile
                                    </Link>
                                    <button
                                        onClick={logoutHandler}
                                        className='block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'
                                    >
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <Link to='/login' className='flex items-center text-gray-700 hover:text-primary transition'>
                                <User className='w-6 h-6' />
                                <span className='ml-1'>Sign In</span>
                            </Link>
                        )}

                        {userInfo && userInfo.isAdmin && (
                            <div className='relative group'>
                                <button className='flex items-center text-gray-700 hover:text-primary transition focus:outline-none'>
                                    <LayoutDashboard className='w-6 h-6' />
                                    <span className='ml-1'>Admin</span>
                                </button>
                                <div className='absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200'>
                                    <Link to='/admin/productlist' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
                                        Products
                                    </Link>
                                    <Link to='/admin/orderlist' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
                                        Orders
                                    </Link>
                                    <Link to='/admin/userlist' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
                                        Users
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className='md:hidden'>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className='text-gray-700 hover:text-primary focus:outline-none'
                        >
                            {isMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className='md:hidden mt-4 space-y-2 pb-4'>
                        <Link
                            to='/cart'
                            className='block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded'
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Cart ({cartItems.reduce((a, c) => a + c.qty, 0)})
                        </Link>
                        {userInfo ? (
                            <>
                                <Link
                                    to='/profile'
                                    className='block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded'
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Profile
                                </Link>
                                <button
                                    onClick={() => {
                                        logoutHandler();
                                        setIsMenuOpen(false);
                                    }}
                                    className='block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded'
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                to='/login'
                                className='block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded'
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Sign In
                            </Link>
                        )}
                        {userInfo && userInfo.isAdmin && (
                            <>
                                <div className='border-t border-gray-200 my-2'></div>
                                <p className='px-4 text-xs text-gray-500 uppercase font-semibold'>Admin</p>
                                <Link
                                    to='/admin/productlist'
                                    className='block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded'
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Products
                                </Link>
                                <Link
                                    to='/admin/orderlist'
                                    className='block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded'
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Orders
                                </Link>
                                <Link
                                    to='/admin/userlist'
                                    className='block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded'
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Users
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
