const FormContainer = ({ children }) => {
    return (
        <div className='container mx-auto px-4'>
            <div className='flex justify-center'>
                <div className='w-full max-w-md p-6 bg-white rounded-lg shadow-md'>
                    {children}
                </div>
            </div>
        </div>
    );
};

export default FormContainer;
