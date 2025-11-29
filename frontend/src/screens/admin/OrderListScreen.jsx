import { Link } from 'react-router-dom';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import { useGetOrdersQuery } from '../../slices/ordersApiSlice';
import { X } from 'lucide-react';

const OrderListScreen = () => {
    const { data: orders, isLoading, error } = useGetOrdersQuery();

    return (
        <>
            <h1 className='text-2xl font-bold mb-6'>Orders</h1>
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>{error?.data?.message || error.error}</Message>
            ) : (
                <div className='overflow-x-auto bg-white rounded-lg shadow'>
                    <table className='min-w-full leading-normal'>
                        <thead>
                            <tr>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
                                    ID
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
                                    USER
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
                                    DATE
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
                                    TOTAL
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
                                    PAID
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
                                    DELIVERED
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'></th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id}>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        <p className='text-gray-900 whitespace-no-wrap'>{order._id}</p>
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        <p className='text-gray-900 whitespace-no-wrap'>{order.user && order.user.name}</p>
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        <p className='text-gray-900 whitespace-no-wrap'>{order.createdAt.substring(0, 10)}</p>
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        <p className='text-gray-900 whitespace-no-wrap'>${order.totalPrice}</p>
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        {order.isPaid ? (
                                            <span className='text-green-600 font-bold'>{order.paidAt.substring(0, 10)}</span>
                                        ) : (
                                            <X className='w-5 h-5 text-red-500' />
                                        )}
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        {order.isDelivered ? (
                                            <span className='text-green-600 font-bold'>{order.deliveredAt.substring(0, 10)}</span>
                                        ) : (
                                            <X className='w-5 h-5 text-red-500' />
                                        )}
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm text-right'>
                                        <Link
                                            to={`/order/${order._id}`}
                                            className='bg-gray-200 text-gray-700 py-1 px-3 rounded text-xs hover:bg-gray-300'
                                        >
                                            Details
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
};

export default OrderListScreen;
