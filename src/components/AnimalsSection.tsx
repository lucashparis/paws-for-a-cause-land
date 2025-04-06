
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Filter, Search } from "lucide-react";
import AnimalCard, { AnimalProps } from "./AnimalCard";

// Sample animal data with fixed images
const animalsData: AnimalProps[] = [
  {
    id: 1,
    name: "Luna",
    type: "Gato",
    age: "2 anos",
    gender: "Fêmea",
    size: "Pequeno",
    image: "https://source.unsplash.com/photo-1573865526739-10659fec78a5"
  },
  {
    id: 2,
    name: "Max",
    type: "Cachorro",
    age: "3 anos",
    gender: "Macho",
    size: "Médio",
    image: "https://source.unsplash.com/photo-1543466835-00a7907e9de1"
  },
  {
    id: 3,
    name: "Bella",
    type: "Gato",
    age: "1 ano",
    gender: "Fêmea",
    size: "Pequeno",
    image: "https://source.unsplash.com/photo-1618826411640-d6df44dd3f7a"
  },
  {
    id: 4,
    name: "Rocky",
    type: "Cachorro",
    age: "5 anos",
    gender: "Macho",
    size: "Grande",
    image: "https://source.unsplash.com/photo-1537151608828-ea2b11777ee8"
  },
  {
    id: 5,
    name: "Simba",
    type: "Gato",
    age: "4 anos",
    gender: "Macho",
    size: "Médio",
    image: "https://source.unsplash.com/photo-1541781774459-bb2af2f05b55"
  },
  {
    id: 6,
    name: "Daisy",
    type: "Cachorro",
    age: "2 anos",
    gender: "Fêmea",
    size: "Pequeno",
    image: "https://source.unsplash.com/photo-1583512603805-3cc6b41f3edb"
  },
  {
    id: 7,
    name: "Oliver",
    type: "Gato",
    age: "3 anos",
    gender: "Macho",
    size: "Médio",
    image: "https://source.unsplash.com/photo-1514888286974-6c03e2ca1dba"
  },
  {
    id: 8,
    name: "Bailey",
    type: "Cachorro",
    age: "4 anos",
    gender: "Fêmea",
    size: "Grande",
    image: "https://source.unsplash.com/photo-1561037404-61cd46aa615b"
  },
  {
    id: 9,
    name: "Charlie",
    type: "Gato",
    age: "2 anos",
    gender: "Macho",
    size: "Pequeno",
    image: "https://source.unsplash.com/photo-1494256997604-768d1f608cac"
  },
  {
    id: 10,
    name: "Lucy",
    type: "Cachorro",
    age: "6 anos",
    gender: "Fêmea",
    size: "Médio",
    image: "https://source.unsplash.com/photo-1575859431774-2e57ed632664"
  }
];

const AnimalsSection = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    type: "all",
    age: "all",
    gender: "all",
    size: "all"
  });
  const [showFilters, setShowFilters] = useState(false);
  const [displayLimit, setDisplayLimit] = useState(6);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const loadMoreAnimals = () => {
    setDisplayLimit(prevLimit => prevLimit + 6);
  };

  const filteredAnimals = animalsData.filter(animal => {
    const matchesSearch = animal.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filters.type === "all" || animal.type.toLowerCase() === filters.type;
    const matchesGender = filters.gender === "all" || animal.gender.toLowerCase().includes(filters.gender);
    
    // Simple age filter (not exact but good enough for demo)
    const matchesAge = filters.age === "all" || 
      (filters.age === "filhote" && animal.age.includes("mês")) ||
      (filters.age === "adulto" && animal.age.includes("ano"));
    
    const matchesSize = filters.size === "all" || animal.size.toLowerCase() === filters.size;
    
    return matchesSearch && matchesType && matchesGender && matchesAge && matchesSize;
  });

  // Limit the animals to display based on the current limit
  const displayedAnimals = filteredAnimals.slice(0, displayLimit);
  const hasMoreAnimals = displayedAnimals.length < filteredAnimals.length;

  return (
    <section id="animals" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Encontre seu novo companheiro</h2>
        <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
          Estes animais estão esperando por um lar amoroso. Encontre o companheiro perfeito para sua família.
        </p>
        
        <div className="mb-10 max-w-3xl mx-auto">
          <div className="flex gap-2">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input 
                placeholder="Buscar por nome" 
                className="pl-10"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={toggleFilters}
            >
              <Filter className="w-4 h-4" />
              <span>Filtros</span>
            </Button>
          </div>
          
          {showFilters && (
            <div className="mt-4 bg-white p-6 rounded-lg shadow-md animate-fade-in">
              <h3 className="font-semibold text-lg mb-4">Filtros</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Type Filter */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Tipo</h4>
                  <div className="space-y-2">
                    {["all", "gato", "cachorro"].map(type => (
                      <button
                        key={type}
                        onClick={() => handleFilterChange("type", type)}
                        className={`flex items-center gap-2 px-2 py-1 rounded-md text-sm w-full ${
                          filters.type === type ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"
                        }`}
                      >
                        {filters.type === type && <Check className="h-3 w-3" />}
                        <span>{type === "all" ? "Todos" : type === "gato" ? "Gato" : "Cachorro"}</span>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Age Filter */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Idade</h4>
                  <div className="space-y-2">
                    {["all", "filhote", "adulto", "idoso"].map(age => (
                      <button
                        key={age}
                        onClick={() => handleFilterChange("age", age)}
                        className={`flex items-center gap-2 px-2 py-1 rounded-md text-sm w-full ${
                          filters.age === age ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"
                        }`}
                      >
                        {filters.age === age && <Check className="h-3 w-3" />}
                        <span>
                          {age === "all" ? "Todas" : age === "filhote" ? "Filhote" : age === "adulto" ? "Adulto" : "Idoso"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Gender Filter */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Gênero</h4>
                  <div className="space-y-2">
                    {["all", "macho", "fêmea"].map(gender => (
                      <button
                        key={gender}
                        onClick={() => handleFilterChange("gender", gender)}
                        className={`flex items-center gap-2 px-2 py-1 rounded-md text-sm w-full ${
                          filters.gender === gender ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"
                        }`}
                      >
                        {filters.gender === gender && <Check className="h-3 w-3" />}
                        <span>{gender === "all" ? "Todos" : gender === "macho" ? "Macho" : "Fêmea"}</span>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Size Filter */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Porte</h4>
                  <div className="space-y-2">
                    {["all", "pequeno", "médio", "grande"].map(size => (
                      <button
                        key={size}
                        onClick={() => handleFilterChange("size", size)}
                        className={`flex items-center gap-2 px-2 py-1 rounded-md text-sm w-full ${
                          filters.size === size ? "bg-orange-100 text-orange-600" : "hover:bg-gray-100"
                        }`}
                      >
                        {filters.size === size && <Check className="h-3 w-3" />}
                        <span>
                          {size === "all" ? "Todos" : size === "pequeno" ? "Pequeno" : size === "médio" ? "Médio" : "Grande"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setFilters({
                      type: "all",
                      age: "all",
                      gender: "all",
                      size: "all"
                    });
                  }}
                >
                  Limpar Filtros
                </Button>
              </div>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {displayedAnimals.length > 0 ? (
            displayedAnimals.map(animal => (
              <AnimalCard key={animal.id} animal={animal} />
            ))
          ) : (
            <div className="col-span-full text-center py-10">
              <p className="text-gray-500 text-lg">Nenhum animal encontrado com os filtros selecionados.</p>
            </div>
          )}
        </div>
        
        {hasMoreAnimals && (
          <div className="text-center mt-10">
            <Button 
              onClick={loadMoreAnimals}
              variant="outline" 
              className="border-orange-500 text-orange-500 hover:text-orange-600 hover:border-orange-600"
            >
              Ver Mais Animais
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AnimalsSection;
