import { Star, StarHalf } from 'lucide-react';

const Rating = ({ value, text }) => {
    return (
        <div className='flex items-center'>
            {[1, 2, 3, 4, 5].map((index) => (
                <span key={index}>
                    {value >= index ? (
                        <Star className='w-4 h-4 text-yellow-400 fill-current' />
                    ) : value >= index - 0.5 ? (
                        <StarHalf className='w-4 h-4 text-yellow-400 fill-current' />
                    ) : (
                        <Star className='w-4 h-4 text-gray-300' />
                    )}
                </span>
            ))}
            <span className='ml-2 text-sm text-gray-600'>{text && text}</span>
        </div>
    );
};

export default Rating;
