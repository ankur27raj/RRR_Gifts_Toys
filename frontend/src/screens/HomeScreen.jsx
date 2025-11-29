import { useParams } from 'react-router-dom';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import Product from '../components/Product';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { Link } from 'react-router-dom';

const HomeScreen = () => {
    const { keyword } = useParams();
    const { data: products, isLoading, error } = useGetProductsQuery({ keyword });

    return (
        <>
            {!keyword ? (
                <div className='bg-primary text-white rounded-lg p-8 mb-8 text-center'>
                    <h1 className='text-4xl font-bold mb-4'>Welcome to RRR Gifts&Toys!</h1>
                    <p className='text-xl'>Discover the best toys for kids of all ages.</p>
                </div>
            ) : (
                <Link to='/' className='btn btn-light mb-4'>
                    Go Back
                </Link>
            )}
            {isLoading ? (
                <Loader />
            ) : error ? (
                <Message variant='danger'>
                    {error?.data?.message || error.error}
                </Message>
            ) : (
                <>
                    <h1 className='text-2xl font-bold mb-6'>Latest Products</h1>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                        {products.map((product) => (
                            <Product key={product._id} product={product} />
                        ))}
                    </div>
                </>
            )}
        </>
    );
};

export default HomeScreen;
