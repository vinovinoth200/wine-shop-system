import React from "react"
import WorkerLogin from "./WorkerLogin";
import { Link } from "react-router-dom";

export default function ConsumerLogin() {
    return (
        <div className="flex items-center justify-center w-full h-screen bg-gray-300">
         <div className="lg:w-1/3 2xl:w-1/4 p-10 bg-white">
                <h2 className="text-center text-3xl font-bold py-5">Login to <span className="text-purple-500">OnlyML</span></h2>
                 <p className=" text-sm py-3 text-gray-700">It is only login for Consumer</p>
         
            <form className="flex flex-col space-y-3">
                <div>
                    <label htmlFor="username" className="text-gray-700 font-bold">Mobile Number:</label>
                    <br />
                    <input type="mobilenumber" id="mobileNumber" name="mobileNumber" required  className="outline-0 px-5 py-2 w-full bg-gray-100" placeholder="Enter Your Mobile Number"/>
                </div>
                <div>
                    <label htmlFor="password" className="text-gray-700 font-bold">OTP:</label>
                    <br />
                    <input type="text" id="OTP" name="OTP" required className="outline-0 px-5 w-full py-2 bg-gray-100" placeholder="Enter your OTP"/>
                </div>
                <button type="submit" className="p-2 bg-purple-500 text-xl text-white font-bold rounded-md drop-shadow-md hover:bg-purple-600">Login</button>
                <p className="text-sm text-center pt-2  pb-3">
                    <span className="font-bold ">Terms and Conditions</span> and <span className="font-bold">Privacy Policy</span></p>
            </form>
            <div className="flex justify-between mt-5 ">
                <a href="/" className="text-blue-500 hover:underline text-sm">Retry OTP?</a>
            
                
                <Link to="/">
                <a className="text-purple-500 hover:underline text-sm" >Worker Login?</a>
                </Link>
            </div>
          </div>
        </div>
    )
}