import brandsCompany from '../assets/images/Brands.png';
export default function Brands() {
  return (
    <section className='py-5 md:my-5'>
    <div className='container mx-auto sm:w-full w-[100%]  overflow-hidden '>
    <img src={brandsCompany} alt="Brands company" className='w-[500px] sm:w-[100%] h-[30px] sm:h-[100%]  animate-[lineBrands_15s_linear_infinite]'></img>
    </div>
    </section>
  )
}
