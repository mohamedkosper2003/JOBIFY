import { useEffect, useState } from "react";
import axios from "axios";
import HeroSection from "../components/HeroSection";
import CompanyCard from "../components/CompanyCard";
import CompaniesGrid from "../components/CompaniesGrid";
import heroImage from "../../assets/images/line-home.png";

export default function CompaniesPage() {
  const [allCompanies, setAllCompanies] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchKeyword, setSearchKeyword] = useState("");
const [searchLocation, setSearchLocation] = useState("");


  useEffect(() => {
    axios
      .get("http://localhost:5000/companies")
      .then((res) => {
        setAllCompanies(res.data);
        setCompanies(res.data.slice(0, 6));
        setFiltered(res.data.slice(0, 6));
      })
      .catch((err) => console.log(err));
  }, []);

  const handleSearch = (keyword, location) => {
    let result = allCompanies;

    if (keyword) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(keyword.toLowerCase()),
      );
    }

    if (location) {
      result = result.filter((c) =>
        c.location.toLowerCase().includes(location.toLowerCase()),
      );
    }

    if (!keyword && !location) {
      setFiltered(companies);
    } else {
      setFiltered(result);
    }
  };

  return (
    <div className="bg-white">
      <HeroSection
        title="Find your "
        subTitle="dream companies"
        image={heroImage}
        parag="Find the dream companies you dream work for"
        onSearch={handleSearch}
          searchKeyword={searchKeyword}
  setSearchKeyword={setSearchKeyword}
  searchLocation={searchLocation}
  setSearchLocation={setSearchLocation}
      />

      <section>
        <div className="container mx-auto ">
          <h1 className="mt-8 font-clash text-2xl font-semibold text-gray-800">
            Recommended Companies
          </h1>
          <p className="text-sm text-gray-500  pt-2 pb-4">
            Based on your profile, company preferences, and recent activity
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((company) => (
              <CompanyCard key={company.id} {...company} />
            ))}
          </div>
        </div>
      </section>

      <CompaniesGrid />
    </div>
  );
}