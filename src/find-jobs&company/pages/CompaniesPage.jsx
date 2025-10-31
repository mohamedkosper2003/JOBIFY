import HeroSection from "../components/HeroSection";
import CompanyCard from "../components/CompanyCard";
import CompaniesGrid from "../components/CompaniesGrid";
import { companies } from "../data/companies";
import heroImage from "../../assets/images/line-home.png";

export default function CompaniesPage() {
    return (
        <div className="bg-white">
            <HeroSection title="Find your " subTitle='dream companies' image={heroImage} parag="Find the dream companies you dream work for" />
            <section>
                <div className="container mx-auto ">
                    <h1 className="mt-8 font-clash text-2xl font-semibold text-gray-800">Recommended Companies</h1>
                    <p className="text-sm text-gray-500  pt-2 pb-4">
                        Based on your profile, company preferences, and recent activity
                    </p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {companies.map((company) => (
                            <CompanyCard key={company.id} {...company} />
                        ))}
                    </div>
                </div>
            </section>
            <CompaniesGrid />
        </div>
    );
}
