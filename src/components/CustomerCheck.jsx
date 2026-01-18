import React from "react";
import { Link , Outlet } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQrcode } from "@fortawesome/free-solid-svg-icons"
import { faCheck } from "@fortawesome/free-solid-svg-icons"


export default function CustomerCheck(){
    return (
    <div className="w-full flex flex-col gap-6">
       <h3 className="font-bold text-2xl">Customer Verification Check Page</h3>
        <div className=" p-5 flex flex-col items-center border border-gray-300 rounded-md gap-3">
            <button className="text-white bg-purple-600 p-3 rounded-md mt-4 flex  gap-2 hover:cursor-pointer"><FontAwesomeIcon icon={faQrcode} />Scan QR Code</button>
           <label htmlFor="">
                <input type="text" placeholder="Enter Customer QR ID" className="border border-gray-300 p-2 rounded-md w-[280px] mt-2"/>
           </label>
            <button className="text-white bg-purple-600 p-3 rounded-md mt-4 hover:cursor-pointer">Verify Customer</button> 
            <h3 className=" font-bold text-xl">OR</h3>
            <label htmlFor="">
                <input type="number"  placeholder="Enter Customer Number" className="border border-gray-300 p-2 rounded-md w-[280px] mt-2"/>
            </label>
            <button className="text-white bg-purple-600 p-3 rounded-md mt-4 hover:cursor-pointer">Verify Customer</button>
        </div>
        <div className="p-5 flex flex-col border border-gray-300 rounded-md gap-3">
            <h3 className=" text-2xl">Today's Status</h3>
            <p className="font-bold">Masked Number: <span className=" "> 987654321 </span></p>
            <p className="font-bold">Consumed Today: <span> 120ML</span></p>
            <p className="font-bold">Remaining Limit: <span> 260ML</span></p>
            <p><FontAwesomeIcon icon={faCheck} style={{color: "white",}} className="rounded-full bg-green-700 pt-0.5 pb-0.5 " /> Eligible to Purchase</p>
        </div>
        <div className="p-5 flex flex-col border border-gray-300 rounded-md gap-3 ">
            <h3 className="text-2xl">Update Purchase</h3>
            <label htmlFor="">
                <input type="number" placeholder="Selete Quantity" className="border border-gray-300 p-2 rounded-md w-[280px] mt-2"/>
                <select name="purchase" id="purchase" className=" border-solid border-gray-300 ml-4 p-1.5 border-2">
                <option value="1">ML</option>
                <option value="2">80ml</option>
                <option value="3">90ml</option>
                <option value="4">120ml</option>
                <option value="5">140ml</option>
            </select> 
            </label>
           <button className="text-white bg-purple-600 p-3 rounded-md mt-4 hover:cursor-pointer w-[160px]">Confirm Sale</button>
        </div>
        <div className=" p-5 flex flex-col border border-gray-300 rounded-md gap-3 items-center">
            <FontAwesomeIcon icon={faCheck} size="2xl" style={{color: "white",}} className="rounded-full bg-green-700 p-6 " />
            <h3 className=" text-2xl">Purchased Successfully</h3>
            <p className="font-bold">Consumed Today: <span> 380ML</span></p>
            <p className="font-bold">Remaining Limit: <span> 0ML</span></p>
            <button className="text-white bg-purple-600 p-3 rounded-md mt-4 hover:cursor-pointer w-[160px]">Done</button>
        </div>
        <div>
            <button className="text-white bg-purple-600 p-3 rounded-md mt-4 hover:cursor-pointer w-[160px]">Back to Home</button>
        </div>
    </div>
    )
}

