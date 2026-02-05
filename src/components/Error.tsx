import Lottie from "lottie-react"
import errorAnimation from '../assets/Lottie/Error 404.json'


const Error = () => {
  return (
    <>
    <div className=" flex flex-col justify-center items-center mt-[40px] mb-14">
    <Lottie animationData={errorAnimation} loop={true} className="w-[200px]" />
    <p className="font-bold text-2xl text-white">City not found</p>
    </div>
    </>
  )
}

export default Error