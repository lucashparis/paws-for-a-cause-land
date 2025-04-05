
import { Card, CardContent } from "@/components/ui/card";

const supporters = [
  {
    id: 1,
    name: "PetShop Feliz",
    image: "https://placehold.co/200x100/orange/white?text=PetShop+Feliz",
    description: "Loja de produtos para animais de estimação",
  },
  {
    id: 2,
    name: "Clínica Vet Amigos",
    image: "https://placehold.co/200x100/skyblue/white?text=VetAmigos",
    description: "Clínica veterinária com atendimento 24h",
  },
  {
    id: 3,
    name: "Ração Premium",
    image: "https://placehold.co/200x100/green/white?text=Ração+Premium",
    description: "Fornecedor de alimentos de alta qualidade para pets",
  },
  {
    id: 4,
    name: "Acessórios Pet",
    image: "https://placehold.co/200x100/purple/white?text=Acessórios+Pet",
    description: "Produtos e acessórios para o bem-estar dos animais",
  },
  {
    id: 5,
    name: "Farmácia Animal",
    image: "https://placehold.co/200x100/red/white?text=Farmácia+Animal",
    description: "Medicamentos e produtos para saúde animal",
  },
];

const SupportersSection = () => {
  return (
    <section id="supporters" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Nossos Apoiadores</h2>
        <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
          Empresas e organizações que acreditam na nossa causa e fazem nosso trabalho possível.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {supporters.map(supporter => (
            <Card key={supporter.id} className="hover-scale overflow-hidden border-none shadow-md">
              <CardContent className="p-0">
                <div className="p-6 flex flex-col items-center">
                  <img 
                    src={supporter.image} 
                    alt={supporter.name}
                    className="h-16 object-contain mb-4"
                  />
                  <h3 className="font-semibold text-lg">{supporter.name}</h3>
                  <p className="text-sm text-gray-500 text-center mt-2">{supporter.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 bg-orange-50 rounded-xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="md:w-2/3 mb-6 md:mb-0">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Torne-se um Apoiador</h3>
              <p className="text-gray-600 max-w-lg">
                Sua empresa pode fazer a diferença na vida de centenas de animais. 
                Entre em contato para conhecer nossos programas de parceria.
              </p>
            </div>
            <div>
              <a 
                href="#contact" 
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white rounded-lg px-6 py-3 font-medium transition-colors"
              >
                Entre em Contato
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportersSection;
