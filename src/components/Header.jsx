import Container from "./Container"
import Logo from "../assets/logo.png"
import { useState } from "react"
import { RxCross2 } from "react-icons/rx";
import { FaBars } from "react-icons/fa";



const Header = () => {
    let [menu,setMenu] = useState (false)
  return (
    <header className="py-3">
       <Container>
        <div className="lg:flex items-center">
            <div className="lg:-2/12">
            <img src={Logo} alt="" />
            </div>
            <div className="lg:w-10/12">
            <ul className={`lg:flex justify-center gap-6 lg:bg-transparent duration-300 ease-in-out
                            ${ menu == true ? "bg-gray-400" 
                                : "mt-[-200px] lg:mt-0"

                            }`}>
                <li className="className='font-dm text-[16px] text-[#767676] font-[700] hover:text-[#262626] duration-300 ease-in-out">Home</li>
                <li className="className='font-dm text-[16px] text-[#767676] font-[700] hover:text-[#262626] duration-300 ease-in-out">Shop</li>
                <li className="className='font-dm text-[16px] text-[#767676] font-[700] hover:text-[#262626] duration-300 ease-in-out">About</li>
                <li className="className='font-dm text-[16px] text-[#767676] font-[700] hover:text-[#262626] duration-300 ease-in-out">Contact</li>
                <li className="className='font-dm text-[16px] text-[#767676] font-[700] hover:text-[#262626] duration-300 ease-in-out">Journal</li>
                    
            </ul>
            </div>
            <div className="lg:hidden absolute top-[10px] right-2" onClick={()=>setMenu(!menu)}>
                        {menu ? <RxCross2 /> :  <FaBars />}
                        

           </div>
        </div>
       </Container>
    </header>
  )
}

export default Header