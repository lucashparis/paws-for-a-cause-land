
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Plus, Search, Trash, Heart } from "lucide-react";
import { toast } from "sonner";
import { AnimalProps } from '@/components/AnimalCard';
import { HeroProps } from '@/components/admin/HeroForm';
import AnimalFormDialog from '@/components/admin/AnimalFormDialog';
import AdoptionDialog from '@/components/admin/AdoptionDialog';
import { ExtendedAnimalProps } from '@/components/admin/AnimalForm';

// Dados de exemplo para a lista de heróis (usando a estrutura da página Heroes.tsx)
const initialHeroes: HeroProps[] = [
  {
    id: 1,
    name: "Maria Silva",
    cpf: "123.456.789-00",
    phone: "(11) 98765-4321",
    cep: "01.234-567",
    city: "São Paulo",
    uf: "SP",
    street: "Rua das Flores",
    number: "123",
    image: "https://placehold.co/100x100/orange/white?text=Maria",
  },
  {
    id: 2,
    name: "João Santos",
    cpf: "987.654.321-00",
    phone: "(21) 91234-5678",
    cep: "12.345-678",
    city: "Rio de Janeiro",
    uf: "RJ",
    street: "Av. Principal",
    number: "456",
    image: "https://placehold.co/100x100/blue/white?text=João",
  },
];

// Dados de exemplo para a lista de animais
const initialAnimals: ExtendedAnimalProps[] = [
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
    history: 'Thor foi resgatado de uma situação de abandono e está procurando um novo lar.',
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
    history: 'Luna é uma gatinha muito dócil e carinhosa.',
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
    history: 'Bob é um cachorrinho muito brincalhão e cheio de energia.',
  },
  { 
    id: 4, 
    name: 'Mia', 
    type: 'Gato', 
    age: '6 meses', 
    gender: 'Fêmea', 
    size: 'Pequeno', 
    image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13', 
    breed: 'Persa',
    city: 'Curitiba',
    state: 'PR',
    neutered: false,
    history: 'Mia foi encontrada na rua ainda filhote e está pronta para adoção.',
  },
  { 
    id: 5, 
    name: 'Rex', 
    type: 'Cachorro', 
    age: '5 anos', 
    gender: 'Macho', 
    size: 'Grande', 
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee', 
    breed: 'Pastor Alemão',
    city: 'Brasília',
    state: 'DF',
    neutered: true,
    history: 'Rex é um cão de guarda muito leal e protetor.',
  },
];

const Animals = () => {
  const [animals, setAnimals] = useState<ExtendedAnimalProps[]>(initialAnimals);
  const [heroes, setHeroes] = useState<HeroProps[]>(initialHeroes);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAdoptionDialogOpen, setIsAdoptionDialogOpen] = useState(false);
  const [currentAnimal, setCurrentAnimal] = useState<ExtendedAnimalProps | undefined>(undefined);
  
  // Filtrar animais com base no termo de pesquisa
  const filteredAnimals = animals.filter(animal => 
    animal.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    animal.type.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Função para excluir um animal
  const handleDelete = (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este animal?')) {
      setAnimals(animals.filter(animal => animal.id !== id));
      toast.success('Animal removido com sucesso!');
    }
  };
  
  // Função para editar um animal
  const handleEdit = (id: number) => {
    const animalToEdit = animals.find(animal => animal.id === id);
    if (animalToEdit) {
      setCurrentAnimal(animalToEdit);
      setIsFormOpen(true);
    }
  };

  // Função para adicionar um novo animal
  const handleAddNew = () => {
    setCurrentAnimal(undefined);
    setIsFormOpen(true);
  };

  // Função para salvar animal (novo ou editado)
  const handleSaveAnimal = (data: any) => {
    if (currentAnimal) {
      // Edição de animal existente
      const updatedAnimals = animals.map(animal => 
        animal.id === currentAnimal.id ? { ...animal, ...data, id: animal.id } : animal
      );
      setAnimals(updatedAnimals);
    } else {
      // Criação de novo animal
      const newId = Math.max(...animals.map(a => a.id)) + 1;
      const newAnimal = {
        id: newId,
        ...data,
        age: data.birth_date ? calculateAge(data.birth_date) : 'Desconhecida',
      };
      
      setAnimals([...animals, newAnimal]);
    }
    
    setIsFormOpen(false);
    setCurrentAnimal(undefined);
  };

  // Função para adotar um animal
  const handleAdopt = (animalId: number, heroId: number) => {
    const updatedAnimals = animals.map(animal => 
      animal.id === animalId ? { ...animal, adopted: true } : animal
    );
    
    setAnimals(updatedAnimals);
    
    const animal = animals.find(a => a.id === animalId);
    const hero = heroes.find(h => h.id === heroId);
    
    toast.success(`${animal?.name} foi adotado por ${hero?.name} com sucesso!`);
  };

  // Função para calcular a idade baseada na data de nascimento
  const calculateAge = (birthDate: Date) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age === 1 ? '1 ano' : `${age} anos`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Gerenciamento de Animais</h2>
        <div className="flex gap-2">
          <Button onClick={handleAddNew}>
            <Plus className="mr-2 h-4 w-4" /> Adicionar Animal
          </Button>
          <Button variant="secondary" onClick={() => setIsAdoptionDialogOpen(true)}>
            <Heart className="mr-2 h-4 w-4" /> Adotar
          </Button>
        </div>
      </div>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <Input
          placeholder="Pesquisar por nome ou tipo..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Imagem</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Tipo</TableHead>
              <TableHead>Idade</TableHead>
              <TableHead>Gênero</TableHead>
              <TableHead>Tamanho</TableHead>
              <TableHead>Raça</TableHead>
              <TableHead>Cidade</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAnimals.length > 0 ? (
              filteredAnimals.map((animal) => (
                <TableRow key={animal.id}>
                  <TableCell>{animal.id}</TableCell>
                  <TableCell>
                    <img 
                      src={animal.image} 
                      alt={animal.name} 
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{animal.name}</TableCell>
                  <TableCell>{animal.type}</TableCell>
                  <TableCell>{animal.age}</TableCell>
                  <TableCell>{animal.gender}</TableCell>
                  <TableCell>{animal.size}</TableCell>
                  <TableCell>{animal.breed}</TableCell>
                  <TableCell>{animal.city}</TableCell>
                  <TableCell>{animal.state}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${animal.adopted ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                      {animal.adopted ? 'Adotado' : 'Disponível'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(animal.id)}>
                        <Edit className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(animal.id)}>
                        <Trash className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={12} className="text-center py-4 text-gray-500">
                  Nenhum animal encontrado
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Modal de formulário */}
      <AnimalFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        animal={currentAnimal}
        onSubmit={handleSaveAnimal}
      />
      
      {/* Modal de adoção */}
      <AdoptionDialog
        open={isAdoptionDialogOpen}
        onOpenChange={setIsAdoptionDialogOpen}
        animals={animals}
        heroes={heroes}
        onAdopt={handleAdopt}
      />
    </div>
  );
};

export default Animals;
