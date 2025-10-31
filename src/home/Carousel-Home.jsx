import { Link } from "react-router-dom";
import imageInCarousel from "../assets/images/imageInCarousel.png";
export default function CarouselHome() {
  return (
    <section className="container mx-auto py-5">
      <div className="img-carousel w-[100%] md:h-130 h-[100%] flex flex-col md:flex-row justify-around items-center max-[457px]:h-[75%]">

      <div className="md:w-[364px] w-[100%] md:block flex flex-col items-start px-7 mt-10 md:mt-0">
        <h2 className="sm:text-5xl  text-3xl font-bold font-[Epilogue] md:mt-0 mt-10">Start posting jobs today</h2>
        <p className="font-bold text-[1rem] my-8">Start posting jobs for only $10.</p>
        <Link to="/signup"><button className="btn text-link bg-white text-[1rem] my-2 border-white transition p-6 font-bold hover:text-white hover:bg-link ">Sign Up For Free</button></Link>
        </div>

        <div className=" md:mt-0 md:px-0 px-5 max-[457px]:mb-5">
      <img className="md:mt-17 mt-0 w-150 bg-white " src={imageInCarousel} alt="imageInCarousel"></img>
      </div>
      </div>
    </section>
  );
}