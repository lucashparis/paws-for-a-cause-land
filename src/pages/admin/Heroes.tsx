
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Plus, Search, Trash } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import HeroFormDialog from "@/components/admin/HeroFormDialog";
import { HeroFormValues, HeroProps } from "@/components/admin/HeroForm";

// Dados de exemplo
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
  {
    id: 3,
    name: "Ana Oliveira",
    cpf: "456.789.123-00",
    phone: "(31) 93456-7890",
    cep: "30.123-456",
    city: "Belo Horizonte",
    uf: "MG",
    street: "Praça Central",
    number: "789",
    image: "https://placehold.co/100x100/purple/white?text=Ana",
  },
];

const Heroes = () => {
  const { toast } = useToast();
  const [heroes, setHeroes] = useState<HeroProps[]>(initialHeroes);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [selectedHero, setSelectedHero] = useState<HeroProps | undefined>(undefined);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [heroToDelete, setHeroToDelete] = useState<HeroProps | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Filtrar heróis com base no termo de pesquisa
  const filteredHeroes = heroes.filter(hero => 
    hero.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    hero.cpf.includes(searchTerm) ||
    hero.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Função para adicionar ou atualizar um herói
  const handleSubmit = (data: HeroFormValues) => {
    if (selectedHero) {
      // Atualizar herói existente
      setHeroes((prev) =>
        prev.map((hero) =>
          hero.id === selectedHero.id
            ? { ...hero, ...data }
            : hero
        )
      );
      toast({
        title: "Herói atualizado",
        description: `${data.name} foi atualizado com sucesso.`,
      });
    } else {
      // Adicionar novo herói
      const newHero: HeroProps = {
        id: Date.now(), // ID temporário
        name: data.name,
        cpf: data.cpf,
        phone: data.phone,
        cep: data.cep,
        city: data.city,
        uf: data.uf,
        street: data.street,
        number: data.number,
        image: data.image || "",
      };
      setHeroes((prev) => [...prev, newHero]);
      toast({
        title: "Herói adicionado",
        description: `${data.name} foi adicionado com sucesso.`,
      });
    }
    setFormDialogOpen(false);
    setSelectedHero(undefined);
  };

  // Abrir diálogo para edição
  const handleEdit = (hero: HeroProps) => {
    setSelectedHero(hero);
    setFormDialogOpen(true);
  };

  // Abrir diálogo para confirmação de exclusão
  const handleDeleteClick = (hero: HeroProps) => {
    setHeroToDelete(hero);
    setDeleteDialogOpen(true);
  };

  // Confirmar exclusão
  const handleDelete = () => {
    if (heroToDelete) {
      setHeroes((prev) =>
        prev.filter((hero) => hero.id !== heroToDelete.id)
      );
      toast({
        title: "Herói removido",
        description: `${heroToDelete.name} foi removido com sucesso.`,
      });
      setDeleteDialogOpen(false);
      setHeroToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Gerenciamento de Heróis</h2>
        <Button onClick={() => {
          setSelectedHero(undefined);
          setFormDialogOpen(true);
        }}>
          <Plus className="mr-2 h-4 w-4" />
          Adicionar Herói
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        <Input
          placeholder="Pesquisar por nome, CPF ou cidade..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredHeroes.length === 0 ? (
        <div className="text-center py-10 border rounded-md bg-muted/50">
          <p className="text-muted-foreground">
            Nenhum herói cadastrado. Clique em "Adicionar Herói" para começar.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead className="w-[100px]">Foto</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead className="w-[150px]">CPF</TableHead>
                <TableHead className="w-[150px]">Telefone</TableHead>
                <TableHead className="w-[150px]">Cidade/UF</TableHead>
                <TableHead className="w-[120px] text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHeroes.map((hero) => (
                <TableRow key={hero.id}>
                  <TableCell className="font-medium">{hero.id}</TableCell>
                  <TableCell>
                    <img 
                      src={hero.image} 
                      alt={hero.name}
                      className="h-10 w-10 object-cover rounded-full"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{hero.name}</TableCell>
                  <TableCell>{hero.cpf}</TableCell>
                  <TableCell>{hero.phone}</TableCell>
                  <TableCell>{`${hero.city}/${hero.uf}`}</TableCell>
                  <TableCell>
                    <div className="flex gap-2 justify-end">
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(hero)}>
                        <Edit className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteClick(hero)}>
                        <Trash className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Diálogo do formulário */}
      <HeroFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        hero={selectedHero}
        onSubmit={handleSubmit}
      />

      {/* Diálogo de confirmação de exclusão */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o herói "{heroToDelete?.name}"? 
              Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Heroes;
