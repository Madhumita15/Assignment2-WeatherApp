import Lottie from "lottie-react"
import loadingAnimation from '../assets/Lottie/Loading-animation.json'

const Loading = () => {
  return (
    <>
    <Lottie className="flex items-center justify-center mt-20" animationData={loadingAnimation} loop={true} />

    </>
  )
}

export default Loading