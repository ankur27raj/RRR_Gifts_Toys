import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import CheckoutSteps from '../components/CheckoutSteps';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { useCreateOrderMutation } from '../slices/ordersApiSlice';
import { clearCartItems } from '../slices/cartSlice';
import { toast } from 'react-toastify';

const PlaceOrderScreen = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);

    const [createOrder, { isLoading, error }] = useCreateOrderMutation();

    useEffect(() => {
        if (!cart.shippingAddress.address) {
            navigate('/shipping');
        } else if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

    const placeOrderHandler = async () => {
        try {
            const res = await createOrder({
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                shippingPrice: cart.shippingPrice,
                taxPrice: cart.taxPrice,
                totalPrice: cart.totalPrice,
            }).unwrap();
            dispatch(clearCartItems());
            navigate(`/order/${res._id}`);
        } catch (err) {
            toast.error(err);
        }
    };

    return (
        <>
            <CheckoutSteps step1 step2 step3 step4 />
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='md:col-span-2'>
                    <div className='bg-white p-6 rounded-lg shadow-sm mb-4'>
                        <h2 className='text-xl font-bold mb-4 text-gray-800'>Shipping</h2>
                        <p className='text-gray-600'>
                            <strong>Address: </strong>
                            {cart.shippingAddress.address}, {cart.shippingAddress.city}{' '}
                            {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
                        </p>
                    </div>

                    <div className='bg-white p-6 rounded-lg shadow-sm mb-4'>
                        <h2 className='text-xl font-bold mb-4 text-gray-800'>Payment Method</h2>
                        <p className='text-gray-600'>
                            <strong>Method: </strong>
                            {cart.paymentMethod}
                        </p>
                    </div>

                    <div className='bg-white p-6 rounded-lg shadow-sm mb-4'>
                        <h2 className='text-xl font-bold mb-4 text-gray-800'>Order Items</h2>
                        {cart.cartItems.length === 0 ? (
                            <Message>Your cart is empty</Message>
                        ) : (
                            <div className='space-y-4'>
                                {cart.cartItems.map((item, index) => (
                                    <div key={index} className='flex items-center border-b pb-4 last:border-0 last:pb-0'>
                                        <img src={item.image} alt={item.name} className='w-16 h-16 object-cover rounded' />
                                        <div className='ml-4 flex-1'>
                                            <Link to={`/product/${item._id}`} className='text-gray-800 hover:text-primary font-semibold'>
                                                {item.name}
                                            </Link>
                                        </div>
                                        <div className='text-gray-600'>
                                            {item.qty} x ${item.price} = ${(item.qty * item.price).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className='md:col-span-1'>
                    <div className='bg-white p-6 rounded-lg shadow-md'>
                        <h2 className='text-xl font-bold mb-4 text-gray-800'>Order Summary</h2>
                        <div className='space-y-2 mb-4'>
                            <div className='flex justify-between'>
                                <span className='text-gray-600'>Items</span>
                                <span className='font-semibold'>${cart.itemsPrice}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-600'>Shipping</span>
                                <span className='font-semibold'>${cart.shippingPrice}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-600'>Tax</span>
                                <span className='font-semibold'>${cart.taxPrice}</span>
                            </div>
                            <div className='border-t pt-2 flex justify-between text-lg font-bold'>
                                <span>Total</span>
                                <span>${cart.totalPrice}</span>
                            </div>
                        </div>

                        {error && <Message variant='danger'>{error.data.message}</Message>}

                        <button
                            type='button'
                            className='w-full bg-primary text-white py-3 px-4 rounded-lg hover:bg-red-600 transition disabled:opacity-50 disabled:cursor-not-allowed'
                            disabled={cart.cartItems.length === 0}
                            onClick={placeOrderHandler}
                        >
                            Place Order
                        </button>
                        {isLoading && <Loader />}
                    </div>
                </div>
            </div>
        </>
    );
};

export default PlaceOrderScreen;
