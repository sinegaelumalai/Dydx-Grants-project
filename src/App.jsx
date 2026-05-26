import Discover from "./Components/Discoverpage";
import Footer from "./Components/Footer";
import FundedGrants from "./Components/FundedGrants";
import Homepage from "./Components/Homepage";
import Navbar from "./Components/Navbar";
import {BrowserRouter , Route, Routes} from "react-router-dom"
import ProgramExpenses from "./Components/ProgramExpenses";
import Blog from "./Components/Blog";
import FaqPage from "./Components/Faqpage";
import Applygraant from "./Components/Applygrant";
const App = () => {
  return ( 
     <>
     <BrowserRouter>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Homepage/>} />
      <Route path="/discover" element={<Discover/>} />
      <Route path="/footer" element={<Footer/>} />
      <Route path="/funded-grants" element={<FundedGrants/>} />
      <Route path="/program-expenses" element={<ProgramExpenses/>} />
      <Route path="/blog" element={<Blog/>} />
      <Route path="/faq" element={<FaqPage/>} />
      <Route path="/apply-grant" element={<Applygraant/>} />
     </Routes>
     </BrowserRouter>
     </>
   );
}
 
export default App;