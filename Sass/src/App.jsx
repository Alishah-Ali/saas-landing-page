import Features from "./component/Feature"
import Footer from "./component/footer"
import Header from "./component/header"
import Hero from "./component/herosection"
import Pricing from "./component/Price"
import Testimonials from "./component/Testimonial"

const App=()=>{
  return(
    <>
      <Header/>
      <Hero />
      <Features/>
      <Testimonials/>
      <Pricing/>
      <Footer/>
    </>
  )
}
export default App