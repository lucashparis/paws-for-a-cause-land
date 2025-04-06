
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, MapPin, Ruler, Calendar, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ExtendedAnimalProps } from "@/components/admin/AnimalForm";
import AdoptionContactModal from "@/components/AdoptionContactModal";

// Dados de exemplo para simular uma API
const animalsData: ExtendedAnimalProps[] = [
  { 
    id: 1, 
    name: 'Thor', 
    type: 'Cachorro', 
    age: '2 anos', 
    gender: 'Macho', 
    size: 'Grande', 
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1', 
    breed: 'Labrador', 
    city: 'São Paulo',
    state: 'SP',
    neutered: true,
    adopted: false,
    history: 'Thor foi resgatado de uma situação de abandono e está procurando um novo lar. É um cachorro muito dócil e brincalhão, adora passear e brincar com bolas. Se adapta bem com outros animais e é ótimo com crianças.'
  },
  { 
    id: 2, 
    name: 'Luna', 
    type: 'Gato', 
    age: '1 ano', 
    gender: 'Fêmea', 
    size: 'Médio', 
    image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6', 
    breed: 'Siamês',
    city: 'Rio de Janeiro',
    state: 'RJ',
    neutered: false,
    adopted: false,
    history: 'Luna é uma gatinha muito dócil e carinhosa. Foi encontrada abandonada ainda filhote e agora está pronta para encontrar uma família que a ame. Adora brincar com bolinhas e dormir em lugares quentinhos.'
  },
  { 
    id: 3, 
    name: 'Bob', 
    type: 'Cachorro', 
    age: '3 anos', 
    gender: 'Macho', 
    size: 'Pequeno', 
    image: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8', 
    breed: 'Poodle',
    city: 'Belo Horizonte',
    state: 'MG',
    neutered: true,
    adopted: false,
    history: 'Bob é um cachorrinho muito brincalhão e cheio de energia. Ele adora correr no parque e brincar de pegar a bolinha. É muito sociável com outros cães e com pessoas.'
  },
];

const AnimalDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [animal, setAnimal] = useState<ExtendedAnimalProps | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula uma chamada de API
    setTimeout(() => {
      const foundAnimal = animalsData.find(a => a.id === Number(id));
      setAnimal(foundAnimal || null);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-pulse text-xl">Carregando detalhes do animal...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!animal) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center flex-col gap-4">
          <h2 className="text-2xl font-bold">Animal não encontrado</h2>
          <p>O animal que você está procurando não existe ou foi removido.</p>
          <Link to="/">
            <Button>Voltar para a página inicial</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors">
            <ChevronLeft className="h-4 w-4" />
            <span>Voltar para a página inicial</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Imagem do animal */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img 
              src={animal.image} 
              alt={animal.name} 
              className="w-full h-[400px] object-cover"
            />
          </div>
          
          {/* Detalhes do animal */}
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-start">
                <h1 className="text-3xl font-bold">{animal.name}</h1>
                <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">
                  {animal.type}
                </span>
              </div>
              <p className="text-gray-500">{animal.breed}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="flex items-center gap-2 p-4">
                  <Calendar className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-sm text-gray-500">Idade</p>
                    <p className="font-medium">{animal.age}</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex items-center gap-2 p-4">
                  <Ruler className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-sm text-gray-500">Porte</p>
                    <p className="font-medium">{animal.size}</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex items-center gap-2 p-4">
                  <Heart className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-sm text-gray-500">Gênero</p>
                    <p className="font-medium">{animal.gender}</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="flex items-center gap-2 p-4">
                  <MapPin className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-sm text-gray-500">Localização</p>
                    <p className="font-medium">{animal.city}, {animal.state}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {animal.adopted ? (
              <div className="bg-green-100 text-green-800 px-4 py-3 rounded-lg">
                <p className="font-medium">Este animal já foi adotado! ❤️</p>
              </div>
            ) : (
              <Button 
                className="w-full py-6 text-lg" 
                onClick={() => setIsModalOpen(true)}
              >
                Quero adotar
              </Button>
            )}
          </div>
        </div>
        
        {/* História do animal */}
        <div className="mt-8 bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-4">História</h2>
          <p className="text-gray-700 leading-relaxed">{animal.history}</p>
        </div>
        
        {/* Informações adicionais */}
        <div className="mt-8 bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-bold mb-4">Informações adicionais</h2>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <span className="font-medium">Castrado:</span> 
              <span>{animal.neutered ? "Sim" : "Não"}</span>
            </li>
            {/* Outras informações podem ser adicionadas aqui */}
          </ul>
        </div>
      </main>
      
      <Footer />
      
      <AdoptionContactModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen}
        animalName={animal.name}
      />
    </div>
  );
};

export default AnimalDetail;
