const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className='bg-gray-800 text-white py-6 mt-auto'>
            <div className='container mx-auto px-4 text-center'>
                <p>RRR Gifts&Toys &copy; {currentYear}</p>
            </div>
        </footer>
    );
};

export default Footer;
