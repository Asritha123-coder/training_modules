// function Navbar()
// {
//     return (
//         <>
//         <div className="flex justify-between p-4 bg-gray-100 ">
//             <div>
           
//                 <div>Logo</div>
            
//             </div>
//             <div className="flex gap-2 font-semibold">
//                 <div className="border-2 rounded-xl p-1">
//                     <input type="text" placeholder="search"></input>
//                 </div>
//                 <div>Docs</div>
//                 <div>Blog</div>
//                 <div>Showcase</div>
//                 <div>Partners</div>
//                 <div>Plus</div>
//                 <div>Github</div>
//             </div>
//         </div>
//         </>
//     )
// }
// export default Navbar;
import { Crown } from 'lucide-react';


function App()
{
    return (
        <>
        <div className="flex justify-between h-15 p-3">
        <div className="flex gap-10 h-10 items-center">
            <div className="flex gap-1 items-center px-5">
                <div className="flex items-center">
               <Crown/> 
            </div>
            <div className="font-bold text-2xl">CLAUSE</div>
            </div>
            
            <div className="flex gap-10 font-normal">
                <div>Solutions</div>
                <div>Customers</div>
                <div>Pricing</div>
            </div>
        </div>
        <div className="flex gap-8 h-10 items-center px-5">
            <button className="rounded-2xl border-2 font-medium bg-white p-2 items-center">Log In</button>
            <button className="rounded-2xl border-2 font-medium bg-green-800 p-2 items-center text-blue-50">Start Now</button>
        </div>
        </div>
        
        </>
    )
}
export default App;