import AboutUs from './components/AboutUs'
import Banner from './components/Banner'
import BestSellers from './components/BestSellers'
import Categories from './components/Categories'
import Footer from './components/Footer'
import NewArrivals from './components/NewArrivals'
import Tickertape from './components/Tickertape'
import Blogs from './components/BlogItems'
import CustomerFeedback from './components/CustomerFeedback'
import ProductTypes from './components/ProductTypes'
import Ingredients from './components/Ingredients'

export default function Home() {
	return (
		<div className='bg-[#FFFFFF] '>
			<Banner />
			<Tickertape />
			<BestSellers />
			<Categories/>
			<ProductTypes />
			<Ingredients />
			<NewArrivals />
			<Blogs />
			<AboutUs/>
			<CustomerFeedback />
			
			<Footer/>
		</div>
	)
}
