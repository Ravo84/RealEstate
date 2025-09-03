import { assets } from '../assets/assets'
import { motion } from 'motion/react'

const About = () => {
  return (
    <motion.div 
      initial={{opacity:0, x:200}}
      transition={{duration:1}}
      whileInView={{opacity:1, x:0}}
      viewport={{once:true}}
    id="About" className="container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden">
      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-20">
        <div className="w-full md:w-1/2 flex justify-center md:justify-start">
          <img
            src={assets.about_img}
            alt="Premium villa or high-rise property"
            className="w-full max-w-lg object-cover rounded-md"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="text-2xl sm:text-4xl font-bold mb-10">
            About <span className="font-light">Our Brand</span>
          </h1>

          <p className="text-gray-500 max-w-md mb-6">
            Explore our exclusive premium properties, from elegant villas to high-rise penthouses. Each home offers comfort, stunning views, and a lifestyle of luxury you deserve.
          </p>

          <div className="grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28">
            <div>
              <p className="text-4xl font-medium text-gray-800">12+</p>
              <p>Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-medium text-gray-800">15+</p>
              <p>Projects Completed</p>
            </div>
            <div>
              <p className="text-4xl font-medium text-gray-800">21+</p>
              <p>Mn. Sq. Ft. Delivered</p>
            </div>
            <div>
              <p className="text-4xl font-medium text-gray-800">27+</p>
              <p>Ongoing Projects</p>
            </div>
          </div>

          <p className='my-10 max-w-lg'>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <button className='bg-blue-600 text-white px-8 py-2 rounded'>Learn More</button>
        </div>
      </div>
    </motion.div>
  )
}

export default About
