import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import FormContainer from '../components/FormContainer';
import CheckoutSteps from '../components/CheckoutSteps';
import { saveShippingAddress } from '../slices/cartSlice';

const ShippingScreen = () => {
    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    const [address, setAddress] = useState(shippingAddress?.address || '');
    const [city, setCity] = useState(shippingAddress?.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress?.postalCode || '');
    const [country, setCountry] = useState(shippingAddress?.country || '');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(saveShippingAddress({ address, city, postalCode, country }));
        navigate('/payment');
    };

    return (
        <FormContainer>
            <CheckoutSteps step1 step2 />
            <h1 className='text-2xl font-bold mb-6 text-center'>Shipping</h1>

            <form onSubmit={submitHandler}>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='address'>
                        Address
                    </label>
                    <input
                        type='text'
                        id='address'
                        placeholder='Enter address'
                        className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                        value={address}
                        required
                        onChange={(e) => setAddress(e.target.value)}
                    ></input>
                </div>

                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='city'>
                        City
                    </label>
                    <input
                        type='text'
                        id='city'
                        placeholder='Enter city'
                        className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                        value={city}
                        required
                        onChange={(e) => setCity(e.target.value)}
                    ></input>
                </div>

                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='postalCode'>
                        Postal Code
                    </label>
                    <input
                        type='text'
                        id='postalCode'
                        placeholder='Enter postal code'
                        className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                        value={postalCode}
                        required
                        onChange={(e) => setPostalCode(e.target.value)}
                    ></input>
                </div>

                <div className='mb-6'>
                    <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='country'>
                        Country
                    </label>
                    <input
                        type='text'
                        id='country'
                        placeholder='Enter country'
                        className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                        value={country}
                        required
                        onChange={(e) => setCountry(e.target.value)}
                    ></input>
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

export default ShippingScreen;
