import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { fa1 } from "@fortawesome/free-solid-svg-icons";
import { fa2 } from "@fortawesome/free-solid-svg-icons";
import { fa3 } from "@fortawesome/free-solid-svg-icons";
import { fa4 } from "@fortawesome/free-solid-svg-icons";
import { faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";
import mobileView from "../assets/mobile-view.png";

export default  function WorkerHome() 
{
    return(
        <div className=" grid grid-cols-3 bg-gray-200 ">
            <div className="col-span-2 space-y-4">
               <h1 className="text-2xl font-bold mb-4">Customer Verification - Instruction</h1>

            <div className=" flex-col gap-4 inline-block  bg-white rounded-lg shadow-md m-4 p-4">
               <h3 className=" "><FontAwesomeIcon className="text-white shadow-none text-sm rounded-full  pt-1 pl-0.5 pr-0.5 pb-1 bg-purple-900" icon={fa1} beatFade /> <strong>Ask the customer</strong> to  open their <strong>Customer Dashboard</strong> on their phone</h3>
               <div>
                 <h3><strong>Prefer</strong> QR code or QR Id :</h3>
                 <p className="">Scanning the QR code is the fastest and securest way to verify the customer.</p>
               </div>
            </div>

            <div className=" flex-col gap-4 inline-block  bg-white rounded-lg shadow-md m-4 p-4">
               <h3 className=" "><FontAwesomeIcon className="text-white shadow-none text-sm rounded-full  pt-1 pl-0.5 pr-0.5 pb-1 bg-purple-900" icon={fa2} beatFade /> If code is not available,enter the customer's registered number mannually.</h3>
            </div>

            <div className=" flex-col gap-4 inline-block  bg-white rounded-lg shadow-md m-4 p-4">
               <h3 className=" "><FontAwesomeIcon className="text-white shadow-none text-sm rounded-full  pt-1 pl-0.5 pr-0.5 pb-1 bg-purple-900" icon={fa3} beatFade /> Check today <strong>consumption</strong> :
               <br />
               Ensure Remaining Limit</h3>
               <div>
                 <p className="">The total ML consumed must be below legal alcohol purchase limits.</p>
               </div>
            </div>

            <div className=" flex-col gap-4 inline-block  bg-white rounded-lg shadow-md m-4 p-4">
               <h3 className=" "><FontAwesomeIcon className="text-white shadow-none text-sm rounded-full  pt-1 pl-0.5 pr-0.5 pb-1 bg-purple-900" icon={fa4} beatFade /><strong> Important Notes :</strong></h3>
               <div>
                 <p className=" ml-6">
                    1. Sales allowed to 18+ only.<br />
                    2. Maximum 380ML per day per customer.<br />
                    3. Never proceed with sales without verifying the daily limit. 
                 </p>
               </div>
            </div>

            <div className=" flex-col gap-4 inline-block  bg-white rounded-lg shadow-md m-4 p-4">
              <p> <FontAwesomeIcon icon={faTriangleExclamation} style={{color: "#e32b2b",}} />
             <span className="text-red-600"> Alcohol consumption is injurious to health</span> For only 18+
              </p>
            </div>

            </div>
            <div className="flex justify-center items-center">
               <img src={mobileView} alt="mobile-view"  className="w-[px] h-auto top-24 pointer-events-none"/>
            </div>
        </div>
    )
}