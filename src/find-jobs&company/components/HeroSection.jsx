import SearchBar from "./SearchBar";

export default function HeroSection({ title, subTitle, image, parag, onSearch ,searchKeyword ,setSearchKeyword , searchLocation ,setSearchLocation }) {
    return (
        <section className="text-center py-10 container mx-auto">
            <h1 className="text-5xl text-black font-semibold flex sm:flex-row flex-col justify-center font-[Clash-Display-medium]">
                {title}
                <div className="sm:relative ">
                    <span className="ml-2 text-sky-400 ">
                        {subTitle}
                        <div className="sm:absolute">
                            {image && (
                                <img
                                    src={image}
                                    alt="Hero"
                                    className="w-full mt-1"
                                />
                            )}
                        </div>
                    </span>
                </div>
            </h1>
            <p className="text-slate-600 my-8 font-semibold mt-10">{parag}</p>
            <SearchBar onSearch={onSearch} searchKeyword={searchKeyword} setSearchKeyword={setSearchKeyword} searchLocation={searchLocation} setSearchLocation={setSearchLocation} />
        </section>
    );
}
