import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import CheckoutSteps from '../components/CheckoutSteps';
import { savePaymentMethod } from '../slices/cartSlice';

const PaymentScreen = () => {
    const [paymentMethod, setPaymentMethod] = useState('PayPal');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    useEffect(() => {
        if (!shippingAddress) {
            navigate('/shipping');
        }
    }, [shippingAddress, navigate]);

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(savePaymentMethod(paymentMethod));
        navigate('/placeorder');
    };

    return (
        <FormContainer>
            <CheckoutSteps step1 step2 step3 />
            <h1 className='text-2xl font-bold mb-6 text-center'>Payment Method</h1>

            <form onSubmit={submitHandler}>
                <div className='mb-6'>
                    <label className='block text-gray-700 text-lg font-bold mb-2'>
                        Select Method
                    </label>
                    <div className='mt-2'>
                        <label className='inline-flex items-center'>
                            <input
                                type='radio'
                                className='form-radio text-primary h-5 w-5'
                                name='paymentMethod'
                                value='PayPal'
                                checked
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            <span className='ml-2 text-gray-700'>PayPal or Credit Card</span>
                        </label>
                    </div>
                </div>

                <button
                    type='submit'
                    className='w-full bg-primary text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:bg-red-600 transition'
                >
                    Continue
                </button>
            </form>
        </FormContainer>
    );
};

export default PaymentScreen;
