import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../slices/cartSlice';
import Message from '../components/Message';
import { Trash2 } from 'lucide-react';

const CartScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state) => state.cart);
    const { cartItems } = cart;

    const addToCartHandler = async (product, qty) => {
        dispatch(addToCart({ ...product, qty }));
    };

    const removeFromCartHandler = async (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping');
    };

    return (
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='md:col-span-2'>
                <h1 className='text-2xl font-bold mb-6'>Shopping Cart</h1>
                {cartItems.length === 0 ? (
                    <Message>
                        Your cart is empty <Link to='/' className='underline'>Go Back</Link>
                    </Message>
                ) : (
                    <div className='space-y-4'>
                        {cartItems.map((item) => (
                            <div key={item._id} className='flex items-center bg-white p-4 rounded-lg shadow-sm'>
                                <img src={item.image} alt={item.name} className='w-20 h-20 object-cover rounded' />
                                <div className='ml-4 flex-1'>
                                    <Link to={`/product/${item._id}`} className='text-lg font-semibold text-gray-800 hover:text-primary'>
                                        {item.name}
                                    </Link>
                                    <div className='text-gray-600'>${item.price}</div>
                                </div>
                                <div className='flex items-center space-x-4'>
                                    <select
                                        className='form-select rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50'
                                        value={item.qty}
                                        onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                                    >
                                        {[...Array(item.countInStock).keys()].map((x) => (
                                            <option key={x + 1} value={x + 1}>
                                                {x + 1}
                                            </option>
                                        ))}
                                    </select>
                                    <button
                                        type='button'
                                        className='text-red-500 hover:text-red-700'
                                        onClick={() => removeFromCartHandler(item._id)}
                                    >
                                        <Trash2 className='w-5 h-5' />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className='md:col-span-1'>
                <div className='bg-white p-6 rounded-lg shadow-md'>
                    <h2 className='text-xl font-bold mb-4'>
                        Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items
                    </h2>
                    <div className='text-2xl font-bold text-gray-800 mb-6'>
                        ${cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}
                    </div>
                    <button
                        type='button'
                        className='w-full bg-primary text-white py-3 px-4 rounded-lg hover:bg-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed'
                        disabled={cartItems.length === 0}
                        onClick={checkoutHandler}
                    >
                        Proceed To Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartScreen;
