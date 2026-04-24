import { useState } from 'react';
import { FadeIn } from '../components/ui/FadeIn';
import { Search, Globe } from 'lucide-react';

const COUNTRIES = [
  {
    name: 'United Kingdom',
    flag: '🇬🇧',
    capital: 'London',
    continent: 'Europe',
    famousPlace: 'Big Ben',
    reasonForEnglish: 'Birthplace of the English language, where it evolved from Germanic roots into a global tongue.',
    funFact: 'England consumes more tea per capita than almost any other country in the world.',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'United States',
    flag: '🇺🇸',
    capital: 'Washington D.C',
    continent: 'North America',
    famousPlace: 'Statue of Liberty',
    reasonForEnglish: 'The primary language used in government, education, and commerce since the colonial era.',
    funFact: 'The United States does not have an official language at the federal level.',
    image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Canada',
    flag: '🇨🇦',
    capital: 'Ottawa',
    continent: 'North America',
    nature: 'Breathtaking mountains & Maple forests',
    reasonForEnglish: 'One of the two official languages, spoken by the vast majority of the population.',
    culture: 'Diverse multiculturalism',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Australia',
    flag: '🇦🇺',
    capital: 'Canberra',
    continent: 'Oceania',
    famousPlace: 'Sydney Opera House',
    reasonForEnglish: 'The national language and the common thread connecting its diverse populace.',
    funFact: 'Australia is the only continent that is also a country.',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=800',
  }
];

const CONTINENTS = ['All', 'Europe', 'North America', 'Oceania'];

export default function Countries() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeContinent, setActiveContinent] = useState('All');

  const filteredCountries = COUNTRIES.filter((country) => {
    const matchesSearch = country.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesContinent = activeContinent === 'All' || country.continent === activeContinent;
    return matchesSearch && matchesContinent;
  });

  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FadeIn>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black text-brand-dark-blue mb-4">
            🌎 Countries Around the English World
          </h1>
          <p className="text-slate-500 text-lg font-medium">Explore the diverse cultures and landmarks of English-speaking nations.</p>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="max-w-xl mx-auto mb-8 px-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-blue transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search countries by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-brand-blue/50 shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Continent Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {CONTINENTS.map((continent) => (
            <button
              key={continent}
              onClick={() => setActiveContinent(continent)}
              className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                activeContinent === continent
                  ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20'
                  : 'bg-white text-slate-500 border border-slate-100 hover:border-brand-blue/30'
              }`}
            >
              {continent}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Reason for Use Section */}
      <FadeIn delay={0.3}>
        <div className="bg-brand-light-blue rounded-[2.5rem] p-10 mb-16 border-2 border-brand-yellow/30 shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="bg-white p-6 rounded-3xl shadow-inner flex-shrink-0">
              <Globe className="w-12 h-12 text-brand-blue" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-brand-dark-blue uppercase tracking-tight mb-3">
                The Reason for English Use <span className="text-brand-blue font-light">Global Language</span>
              </h2>
              <p className="text-slate-700 leading-relaxed font-medium">
                English is used internationally as a <strong>lingua franca</strong>—a common language that allows people who don't share a native tongue to communicate. It is the language of global science, aviation, tourism, and the internet. In the countries below, English serves as the primary gateway to international collaboration and cultural exchange.
              </p>
            </div>
          </div>
        </div>
      </FadeIn>

      {filteredCountries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCountries.map((country, idx) => (
            <FadeIn key={country.name} delay={idx * 0.1}>
              <div className="vibrant-card overflow-hidden !p-0">
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-xl text-3xl shadow-lg border border-slate-100">
                    {country.flag}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-2xl font-black text-brand-dark-blue uppercase tracking-tight mb-2">{country.name}</h2>
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent-yellow mb-4 block">{country.continent}</span>
                  
                  <div className="space-y-3 text-slate-600 mb-8 flex-grow">
                    <p className="flex items-center gap-2">
                      <span className="font-bold text-brand-blue uppercase text-[10px] tracking-widest bg-brand-light-blue px-2 py-1 rounded">Capital</span> 
                      <span className="font-medium text-slate-800">{country.capital}</span>
                    </p>
                    
                    <div className="pt-4 space-y-4">
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-sm">
                        <span className="font-black text-brand-blue block mb-1 uppercase text-[10px] tracking-widest underline decoration-brand-yellow decoration-2">Reason for English</span>
                        <p className="text-slate-700 italic font-medium">{country.reasonForEnglish}</p>
                      </div>
                      <div className="bg-brand-yellow/10 p-4 rounded-2xl text-sm border border-brand-yellow/20">
                        <span className="font-black text-brand-accent-yellow block mb-1 uppercase text-[10px] tracking-widest">Fun Fact</span>
                        <p className="text-slate-800">{country.funFact}</p>
                      </div>
                    </div>
                  </div>
                  <button className="vibrant-button w-full justify-center">
                    Learn more
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      ) : (
        <FadeIn delay={0.1}>
          <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
            <h3 className="text-2xl font-black text-slate-400 uppercase tracking-widest">No countries matched your search</h3>
            <p className="text-slate-400 mt-2">Try searching for a different country or clear the search bar.</p>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
