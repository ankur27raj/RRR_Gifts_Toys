import { Link } from 'react-router-dom';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
    return (
        <nav className='flex justify-center mb-8'>
            <ol className='flex items-center space-x-4'>
                <li>
                    {step1 ? (
                        <Link to='/login' className='text-primary font-semibold'>
                            Sign In
                        </Link>
                    ) : (
                        <span className='text-gray-400'>Sign In</span>
                    )}
                </li>
                <li>
                    <span className='text-gray-400'>&gt;</span>
                </li>
                <li>
                    {step2 ? (
                        <Link to='/shipping' className='text-primary font-semibold'>
                            Shipping
                        </Link>
                    ) : (
                        <span className='text-gray-400'>Shipping</span>
                    )}
                </li>
                <li>
                    <span className='text-gray-400'>&gt;</span>
                </li>
                <li>
                    {step3 ? (
                        <Link to='/payment' className='text-primary font-semibold'>
                            Payment
                        </Link>
                    ) : (
                        <span className='text-gray-400'>Payment</span>
                    )}
                </li>
                <li>
                    <span className='text-gray-400'>&gt;</span>
                </li>
                <li>
                    {step4 ? (
                        <Link to='/placeorder' className='text-primary font-semibold'>
                            Place Order
                        </Link>
                    ) : (
                        <span className='text-gray-400'>Place Order</span>
                    )}
                </li>
            </ol>
        </nav>
    );
};

export default CheckoutSteps;
