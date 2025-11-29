import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import Message from '../components/Message';
import Loader from '../components/Loader';
import { useProfileMutation } from '../slices/usersApiSlice';
import { setCredentials } from '../slices/authSlice';
import { useGetMyOrdersQuery } from '../slices/ordersApiSlice';
import { X } from 'lucide-react';

const ProfileScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const dispatch = useDispatch();

    const { userInfo } = useSelector((state) => state.auth);

    const [updateProfile, { isLoading: loadingUpdateProfile }] = useProfileMutation();
    const { data: orders, isLoading: loadingOrders, error: errorOrders } = useGetMyOrdersQuery();

    useEffect(() => {
        if (userInfo) {
            setName(userInfo.name);
            setEmail(userInfo.email);
        }
    }, [userInfo, userInfo.name, userInfo.email]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
        } else {
            try {
                const res = await updateProfile({
                    _id: userInfo._id,
                    name,
                    email,
                    password,
                }).unwrap();
                dispatch(setCredentials({ ...res }));
                toast.success('Profile updated successfully');
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    return (
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
            <div className='md:col-span-1'>
                <h2 className='text-2xl font-bold mb-4'>User Profile</h2>
                <form onSubmit={submitHandler}>
                    <div className='mb-4'>
                        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='name'>
                            Name
                        </label>
                        <input
                            type='text'
                            id='name'
                            placeholder='Enter name'
                            className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        ></input>
                    </div>

                    <div className='mb-4'>
                        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='email'>
                            Email Address
                        </label>
                        <input
                            type='email'
                            id='email'
                            placeholder='Enter email'
                            className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        ></input>
                    </div>

                    <div className='mb-4'>
                        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password'>
                            Password
                        </label>
                        <input
                            type='password'
                            id='password'
                            placeholder='Enter password'
                            className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        ></input>
                    </div>

                    <div className='mb-6'>
                        <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='confirmPassword'>
                            Confirm Password
                        </label>
                        <input
                            type='password'
                            id='confirmPassword'
                            placeholder='Confirm password'
                            className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        ></input>
                    </div>

                    <button
                        type='submit'
                        className='w-full bg-primary text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:bg-red-600 transition'
                    >
                        Update
                    </button>
                    {loadingUpdateProfile && <Loader />}
                </form>
            </div>
            <div className='md:col-span-3'>
                <h2 className='text-2xl font-bold mb-4'>My Orders</h2>
                {loadingOrders ? (
                    <Loader />
                ) : errorOrders ? (
                    <Message variant='danger'>
                        {errorOrders?.data?.message || errorOrders.error}
                    </Message>
                ) : (
                    <div className='overflow-x-auto'>
                        <table className='min-w-full bg-white border border-gray-200'>
                            <thead>
                                <tr className='bg-gray-100 text-gray-600 uppercase text-sm leading-normal'>
                                    <th className='py-3 px-6 text-left'>ID</th>
                                    <th className='py-3 px-6 text-left'>DATE</th>
                                    <th className='py-3 px-6 text-left'>TOTAL</th>
                                    <th className='py-3 px-6 text-left'>PAID</th>
                                    <th className='py-3 px-6 text-left'>DELIVERED</th>
                                    <th className='py-3 px-6 text-left'></th>
                                </tr>
                            </thead>
                            <tbody className='text-gray-600 text-sm font-light'>
                                {orders.map((order) => (
                                    <tr key={order._id} className='border-b border-gray-200 hover:bg-gray-50'>
                                        <td className='py-3 px-6 text-left whitespace-nowrap font-medium'>{order._id}</td>
                                        <td className='py-3 px-6 text-left'>{order.createdAt.substring(0, 10)}</td>
                                        <td className='py-3 px-6 text-left'>${order.totalPrice}</td>
                                        <td className='py-3 px-6 text-left'>
                                            {order.isPaid ? (
                                                <span className='text-green-600 font-bold'>
                                                    {order.paidAt.substring(0, 10)}
                                                </span>
                                            ) : (
                                                <X className='w-5 h-5 text-red-500' />
                                            )}
                                        </td>
                                        <td className='py-3 px-6 text-left'>
                                            {order.isDelivered ? (
                                                <span className='text-green-600 font-bold'>
                                                    {order.deliveredAt.substring(0, 10)}
                                                </span>
                                            ) : (
                                                <X className='w-5 h-5 text-red-500' />
                                            )}
                                        </td>
                                        <td className='py-3 px-6 text-left'>
                                            <Link to={`/order/${order._id}`} className='bg-gray-200 text-gray-700 py-1 px-3 rounded text-xs hover:bg-gray-300'>
                                                Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileScreen;
