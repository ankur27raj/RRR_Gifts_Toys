import { Link } from 'react-router-dom';
import Rating from './Rating';

const Product = ({ product }) => {
    return (
        <div className='bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300'>
            <Link to={`/product/${product._id}`}>
                <img
                    src={product.image}
                    alt={product.name}
                    className='w-full h-48 object-cover'
                />
            </Link>
            <div className='p-4'>
                <Link to={`/product/${product._id}`}>
                    <h3 className='text-lg font-semibold text-gray-800 mb-2 truncate'>
                        {product.name}
                    </h3>
                </Link>
                <div className='flex items-center justify-between mb-2'>
                    <Rating value={product.rating} text={`${product.numReviews} reviews`} />
                </div>
                <div className='text-xl font-bold text-gray-900'>${product.price}</div>
            </div>
        </div>
    );
};

export default Product;
