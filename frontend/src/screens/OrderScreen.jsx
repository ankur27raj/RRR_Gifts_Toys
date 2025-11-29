import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Message from '../components/Message';
import Loader from '../components/Loader';
import {
    useGetOrderDetailsQuery,
    usePayOrderMutation,
    useDeliverOrderMutation,
    useGetRazorpayKeyQuery,
    useCreateRazorpayOrderMutation,
    useVerifyRazorpayPaymentMutation,
} from '../slices/ordersApiSlice';

const OrderScreen = () => {
    const { id: orderId } = useParams();

    const {
        data: order,
        refetch,
        isLoading,
        error,
    } = useGetOrderDetailsQuery(orderId);

    const [payOrder, { isLoading: loadingPay }] = usePayOrderMutation();
    const [deliverOrder, { isLoading: loadingDeliver }] = useDeliverOrderMutation();

    const { data: razorpayKey } = useGetRazorpayKeyQuery();
    const [createRazorpayOrder] = useCreateRazorpayOrderMutation();
    const [verifyRazorpayPayment] = useVerifyRazorpayPaymentMutation();

    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (!window.Razorpay) {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.async = true;
            document.body.appendChild(script);
        }
    }, []);

    const onPayHandler = async () => {
        try {
            const orderData = await createRazorpayOrder({ amount: order.totalPrice }).unwrap();

            const options = {
                key: razorpayKey.keyId,
                amount: orderData.amount,
                currency: 'INR',
                name: 'RRR Gifts&Toys',
                description: `Order #${order._id}`,
                order_id: orderData.id,
                handler: async function (response) {
                    try {
                        await verifyRazorpayPayment(response).unwrap();

                        // Update order status in DB
                        const paymentResult = {
                            id: response.razorpay_payment_id,
                            status: 'COMPLETED',
                            update_time: new Date().toISOString(),
                            email_address: userInfo.email,
                        };
                        await payOrder({ orderId, details: paymentResult });
                        refetch();
                        toast.success('Payment Successful');
                    } catch (err) {
                        toast.error(err?.data?.message || err.error);
                    }
                },
                prefill: {
                    name: userInfo.name,
                    email: userInfo.email,
                },
                theme: {
                    color: '#FF6B6B',
                },
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.open();
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    const deliverHandler = async () => {
        try {
            await deliverOrder(orderId);
            refetch();
            toast.success('Order Delivered');
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    return isLoading ? (
        <Loader />
    ) : error ? (
        <Message variant='danger'>{error?.data?.message || error.error}</Message>
    ) : (
        <>
            <h1 className='text-2xl font-bold mb-6'>Order {order._id}</h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                <div className='md:col-span-2'>
                    <div className='bg-white p-6 rounded-lg shadow-sm mb-4'>
                        <h2 className='text-xl font-bold mb-4 text-gray-800'>Shipping</h2>
                        <p className='text-gray-600 mb-2'>
                            <strong>Name: </strong> {order.user.name}
                        </p>
                        <p className='text-gray-600 mb-2'>
                            <strong>Email: </strong>{' '}
                            <a href={`mailto:${order.user.email}`} className='text-primary hover:underline'>
                                {order.user.email}
                            </a>
                        </p>
                        <p className='text-gray-600 mb-4'>
                            <strong>Address: </strong>
                            {order.shippingAddress.address}, {order.shippingAddress.city}{' '}
                            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                        </p>
                        {order.isDelivered ? (
                            <Message variant='success'>
                                Delivered on {order.deliveredAt.substring(0, 10)}
                            </Message>
                        ) : (
                            <Message variant='danger'>Not Delivered</Message>
                        )}
                    </div>

                    <div className='bg-white p-6 rounded-lg shadow-sm mb-4'>
                        <h2 className='text-xl font-bold mb-4 text-gray-800'>Payment Method</h2>
                        <p className='text-gray-600 mb-4'>
                            <strong>Method: </strong>
                            {order.paymentMethod}
                        </p>
                        {order.isPaid ? (
                            <Message variant='success'>Paid on {order.paidAt.substring(0, 10)}</Message>
                        ) : (
                            <Message variant='danger'>Not Paid</Message>
                        )}
                    </div>

                    <div className='bg-white p-6 rounded-lg shadow-sm mb-4'>
                        <h2 className='text-xl font-bold mb-4 text-gray-800'>Order Items</h2>
                        {order.orderItems.length === 0 ? (
                            <Message>Order is empty</Message>
                        ) : (
                            <div className='space-y-4'>
                                {order.orderItems.map((item, index) => (
                                    <div key={index} className='flex items-center border-b pb-4 last:border-0 last:pb-0'>
                                        <img src={item.image} alt={item.name} className='w-16 h-16 object-cover rounded' />
                                        <div className='ml-4 flex-1'>
                                            <Link to={`/product/${item.product}`} className='text-gray-800 hover:text-primary font-semibold'>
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
                                <span className='font-semibold'>${order.itemsPrice}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-600'>Shipping</span>
                                <span className='font-semibold'>${order.shippingPrice}</span>
                            </div>
                            <div className='flex justify-between'>
                                <span className='text-gray-600'>Tax</span>
                                <span className='font-semibold'>${order.taxPrice}</span>
                            </div>
                            <div className='border-t pt-2 flex justify-between text-lg font-bold'>
                                <span>Total</span>
                                <span>${order.totalPrice}</span>
                            </div>
                        </div>

                        {!order.isPaid && (
                            <div className='mb-4'>
                                {loadingPay && <Loader />}
                                <button
                                    className='w-full bg-primary text-white py-3 px-4 rounded-lg hover:bg-red-600 transition'
                                    onClick={onPayHandler}
                                >
                                    Pay with Razorpay
                                </button>
                            </div>
                        )}

                        {loadingDeliver && <Loader />}
                        {userInfo && userInfo.isAdmin && order.isPaid && !order.isDelivered && (
                            <button
                                type='button'
                                className='w-full bg-gray-800 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition'
                                onClick={deliverHandler}
                            >
                                Mark As Delivered
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default OrderScreen;
