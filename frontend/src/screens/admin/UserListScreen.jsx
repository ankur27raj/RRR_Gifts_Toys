import { Link } from 'react-router-dom';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import { useGetUsersQuery, useDeleteUserMutation } from '../../slices/usersApiSlice';
import { toast } from 'react-toastify';
import { Check, X, Edit, Trash2 } from 'lucide-react';

const UserListScreen = () => {
    const { data: users, refetch, isLoading, error } = useGetUsersQuery();

    const [deleteUser, { isLoading: loadingDelete }] = useDeleteUserMutation();

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await deleteUser(id);
                refetch();
                toast.success('User deleted');
            } catch (err) {
                toast.error(err?.data?.message || err.error);
            }
        }
    };

    return (
        <>
            <h1 className='text-2xl font-bold mb-6'>Users</h1>
            {loadingDelete && <Loader />}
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
                                    NAME
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
                                    EMAIL
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'>
                                    ADMIN
                                </th>
                                <th className='px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider'></th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user._id}>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        <p className='text-gray-900 whitespace-no-wrap'>{user._id}</p>
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        <p className='text-gray-900 whitespace-no-wrap'>{user.name}</p>
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        <a href={`mailto:${user.email}`} className='text-blue-600 hover:underline'>
                                            {user.email}
                                        </a>
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm'>
                                        {user.isAdmin ? (
                                            <Check className='w-5 h-5 text-green-600' />
                                        ) : (
                                            <X className='w-5 h-5 text-red-500' />
                                        )}
                                    </td>
                                    <td className='px-5 py-5 border-b border-gray-200 bg-white text-sm text-right'>
                                        <Link
                                            to={`/admin/user/${user._id}/edit`}
                                            className='text-blue-600 hover:text-blue-900 mr-4 inline-block'
                                        >
                                            <Edit className='w-5 h-5' />
                                        </Link>
                                        <button
                                            onClick={() => deleteHandler(user._id)}
                                            className='text-red-600 hover:text-red-900 inline-block'
                                        >
                                            <Trash2 className='w-5 h-5' />
                                        </button>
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

export default UserListScreen;
