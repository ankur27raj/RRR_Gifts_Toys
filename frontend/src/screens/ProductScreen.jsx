import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductDetailsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';
import Rating from '../components/Rating';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

const ProductScreen = () => {
    const { id: productId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [qty, setQty] = useState(1);

    const {
        data: product,
        isLoading,
        error,
    } = useGetProductDetailsQuery(productId);

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    return (
        <>
            <Link className='flex items-center text-gray-600 hover:text-primary mb-4' to='/'>
                <ArrowLeft className='w-4 h-4 mr-1' /> Go Back
            </Link>

            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>
                    {error?.data?.message || error.error}
                </Message>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                    <div className='md:col-span-1'>
                        <img
                            src={product.image}
                            alt={product.name}
                            className='w-full rounded-lg shadow-md'
                        />
                    </div>
                    <div className='md:col-span-1'>
                        <h3 className='text-2xl font-bold text-gray-800 mb-2'>
                            {product.name}
                        </h3>
                        <div className='mb-4'>
                            <Rating
                                value={product.rating}
                                text={`${product.numReviews} reviews`}
                            />
                        </div>
                        <div className='text-3xl font-bold text-primary mb-4'>
                            ${product.price}
                        </div>
                        <p className='text-gray-600 mb-6'>{product.description}</p>

                        <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-100'>
                            <div className='flex justify-between items-center mb-4'>
                                <span className='text-gray-700 font-semibold'>Price:</span>
                                <span className='text-xl font-bold'>${product.price}</span>
                            </div>
                            <div className='flex justify-between items-center mb-4'>
                                <span className='text-gray-700 font-semibold'>Status:</span>
                                <span
                                    className={
                                        product.countInStock > 0 ? 'text-green-600' : 'text-red-600'
                                    }
                                >
                                    {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}
                                </span>
                            </div>

                            {product.countInStock > 0 && (
                                <div className='flex justify-between items-center mb-6'>
                                    <span className='text-gray-700 font-semibold'>Qty:</span>
                                    <select
                                        className='form-select block w-20 mt-1 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50'
                                        value={qty}
                                        onChange={(e) => setQty(Number(e.target.value))}
                                    >
                                        {[...Array(product.countInStock).keys()].map((x) => (
                                            <option key={x + 1} value={x + 1}>
                                                {x + 1}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <button
                                className='w-full bg-primary text-white py-3 px-4 rounded-lg hover:bg-red-600 transition flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed'
                                type='button'
                                disabled={product.countInStock === 0}
                                onClick={addToCartHandler}
                            >
                                <ShoppingCart className='w-5 h-5 mr-2' />
                                Add To Cart
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductScreen;
