
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Plus, Search, Trash } from "lucide-react";
import { toast } from "sonner";
import { AnimalProps } from '@/components/AnimalCard';

// Dados de exemplo para a lista de animais
const initialAnimals: AnimalProps[] = [
  { id: 1, name: 'Thor', type: 'Cachorro', age: '2 anos', gender: 'Macho', size: 'Grande', image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1' },
  { id: 2, name: 'Luna', type: 'Gato', age: '1 ano', gender: 'Fêmea', size: 'Médio', image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6' },
  { id: 3, name: 'Bob', type: 'Cachorro', age: '3 anos', gender: 'Macho', size: 'Pequeno', image: 'https://images.unsplash.com/photo-1517423440428-a5a00ad493e8' },
  { id: 4, name: 'Mia', type: 'Gato', age: '6 meses', gender: 'Fêmea', size: 'Pequeno', image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13' },
  { id: 5, name: 'Rex', type: 'Cachorro', age: '5 anos', gender: 'Macho', size: 'Grande', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee' },
];

const Animals = () => {
  const [animals, setAnimals] = useState<AnimalProps[]>(initialAnimals);
  const [searchTerm, setSearchTerm] = useState('');
  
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
  
  // Função para editar um animal (apenas simulação)
  const handleEdit = (id: number) => {
    toast.info('Funcionalidade de edição será implementada em breve!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Gerenciamento de Animais</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Adicionar Animal
        </Button>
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
                <TableCell colSpan={8} className="text-center py-4 text-gray-500">
                  Nenhum animal encontrado
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Animals;
