import { Link, Outlet } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { faClipboardList } from "@fortawesome/free-solid-svg-icons";

export default function WorkerLayout() {
  return (
    
    <div className="flex h-screen overflow-hidden" >
      
      {/* LEFT NAV */}
      
      <div className="w-64 bg-purple-800  text-white items-center flex flex-col  ">
        <div className=" pt-7 border-b border-gray-700 text-center">
          <h1 className="text-2xl font-bold text-center mt-2">Wine Shop</h1>
          <p className="text-center mt-1 mb-10">Authorised by OnlyML</p>
        </div>

        <div className="flex flex-col gap-2 mt-10 w-full ">

          <Link to="" className="text-center text-xl font-bold hover:bg-purple-900 p-4 hover:translate-y-1 transition-all duration-300 ease-in-out">Worker Dashboard</Link>
      
          <Link to="customerCheck" className="text-center hover:bg-purple-900 font-bold text-xl p-4 hover:translate-y-1 transition-all duration-300 ease-in-out"><FontAwesomeIcon icon={faMagnifyingGlass} />Customer Check</Link>

          <Link to="/todaySummary" className="text-center hover:bg-purple-900 font-bold text-xl p-4 hover:translate-y-1 transition-all duration-300 ease-in-out"><FontAwesomeIcon icon={faClipboardList} />Today Summary</Link>

          <Link to="/" className="text-center hover:bg-purple-900 font-bold text-xl p-4 hover:translate-y-1 transition-all duration-300 ease-in-out"><FontAwesomeIcon icon={faRightFromBracket} />Logout</Link>
        </div>
      </div>

      {/* RIGHT SIDE (THIS IS THE SCREEN) */}
      
      <div className="flex-1 p-4 bg-gray-200 overflow-y-auto">
        <Outlet />
      </div>

    </div>
  );
}