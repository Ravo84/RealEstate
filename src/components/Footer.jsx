import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footers'>
      <div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
        
        {/* Left Section */}
        <div className='w-full md:w-1/3 mb-8 md:mb-0'>
          <img src={assets.logo_dark} alt="Company Logo" />
          <p className='text-gray-400 mt-6 mb-6'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. 
            Praesent libero. Sed cursus ante dapibus diam. Sed nisi.
          </p>
        </div>

        {/* Company Links */}
        <div className='w-full md:w-1/5 mb-8 md:mb-0'>
          <h3 className='text-white text-lg font-bold mb-6'>Company</h3>
          <ul className='flex flex-col gap-2 text-gray-400'>
            <li><a href="#Header" className='hover:text-white'>Home</a></li>
            <li><a href="#About" className='hover:text-white'>About Us</a></li>
            <li><a href="#Contact" className='hover:text-white'>Contact Us</a></li>
            <li><a href="#" className='hover:text-white'>Privacy Policy</a></li>
          </ul>
        </div>

        {/* Placeholder for extra section */}
        <div className='w-full md:w-1/3'>
           <h3 className='text-white text-lg font-bold mb-4'>Subscribe to our Newsletter.</h3>
           <p className='text-gray-400 mb-4 max-w-150'>Integer nec odio. 
            Praesent libero. Sed cursus ante dapibus diam. Sed nisi.</p>
            <div className='flex gap-2'>
                <input type="email" placeholder='Enter your email' className='p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none w-full md:w-auto' />
              <button className='py-2 px-4 rounded bg-blue-500 text-white'>Subscribe</button>
            </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center text-gray-500 mt-8">
        © {new Date().getFullYear()} Westland Real Estate. All Rights Reserved.
      </div>
    </div>
  )
}

export default Footer
