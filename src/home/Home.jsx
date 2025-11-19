import Brands from "./Brands";
import CarouselHome from "./Carousel-Home";
import Category from "./Category";
import FeaturedJobs from "./Featured-Jobs";
import HeroSec from "./HeroSec";
import LatestJobs from "./LatestJobs";



export default function  Home() {


  return (
    <>
      <HeroSec />
      <Brands />
      <Category />
      <CarouselHome />
      <FeaturedJobs />
      <LatestJobs/>
    </>
  );
}