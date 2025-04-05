
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import SupporterFormDialog, { SupporterProps } from "@/components/admin/SupporterFormDialog";
import { SupporterFormValues } from "@/components/admin/SupporterForm";

// Dados de exemplo
const initialSupporters: SupporterProps[] = [
  {
    id: 1,
    name: "PetShop Feliz",
    description: "Loja de produtos para animais de estimação",
    image: "https://placehold.co/200x100/orange/white?text=PetShop+Feliz",
  },
  {
    id: 2,
    name: "Clínica Vet Amigos",
    description: "Clínica veterinária com atendimento 24h",
    image: "https://placehold.co/200x100/skyblue/white?text=VetAmigos",
  },
  {
    id: 3,
    name: "Ração Premium",
    description: "Fornecedor de alimentos de alta qualidade para pets",
    image: "https://placehold.co/200x100/green/white?text=Ração+Premium",
  },
  {
    id: 4,
    name: "Acessórios Pet",
    description: "Produtos e acessórios para o bem-estar dos animais",
    image: "https://placehold.co/200x100/purple/white?text=Acessórios+Pet",
  },
  {
    id: 5,
    name: "Farmácia Animal",
    description: "Medicamentos e produtos para saúde animal",
    image: "https://placehold.co/200x100/red/white?text=Farmácia+Animal",
  },
];

const Supporters = () => {
  const { toast } = useToast();
  const [supporters, setSupporters] = useState<SupporterProps[]>(initialSupporters);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [selectedSupporter, setSelectedSupporter] = useState<SupporterProps | undefined>(undefined);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [supporterToDelete, setSupporterToDelete] = useState<SupporterProps | null>(null);

  // Função para adicionar ou atualizar um apoiador
  const handleSubmit = (data: SupporterFormValues) => {
    if (selectedSupporter) {
      // Atualizar apoiador existente
      setSupporters((prev) =>
        prev.map((supporter) =>
          supporter.id === selectedSupporter.id
            ? { ...supporter, ...data }
            : supporter
        )
      );
      toast({
        title: "Apoiador atualizado",
        description: `${data.name} foi atualizado com sucesso.`,
      });
    } else {
      // Adicionar novo apoiador
      const newSupporter: SupporterProps = {
        id: Date.now(), // ID temporário
        ...data,
      };
      setSupporters((prev) => [...prev, newSupporter]);
      toast({
        title: "Apoiador adicionado",
        description: `${data.name} foi adicionado com sucesso.`,
      });
    }
    setFormDialogOpen(false);
    setSelectedSupporter(undefined);
  };

  // Abrir diálogo para edição
  const handleEdit = (supporter: SupporterProps) => {
    setSelectedSupporter(supporter);
    setFormDialogOpen(true);
  };

  // Abrir diálogo para confirmação de exclusão
  const handleDeleteClick = (supporter: SupporterProps) => {
    setSupporterToDelete(supporter);
    setDeleteDialogOpen(true);
  };

  // Confirmar exclusão
  const handleDelete = () => {
    if (supporterToDelete) {
      setSupporters((prev) =>
        prev.filter((supporter) => supporter.id !== supporterToDelete.id)
      );
      toast({
        title: "Apoiador removido",
        description: `${supporterToDelete.name} foi removido com sucesso.`,
      });
      setDeleteDialogOpen(false);
      setSupporterToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Apoiadores</h2>
        <Button onClick={() => {
          setSelectedSupporter(undefined);
          setFormDialogOpen(true);
        }}>
          <Plus className="mr-2 h-4 w-4" />
          Adicionar Apoiador
        </Button>
      </div>

      {supporters.length === 0 ? (
        <div className="text-center py-10 border rounded-md bg-muted/50">
          <p className="text-muted-foreground">
            Nenhum apoiador cadastrado. Clique em "Adicionar Apoiador" para começar.
          </p>
        </div>
      ) : (
        <div className="border rounded-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">ID</TableHead>
                <TableHead className="w-[200px]">Imagem</TableHead>
                <TableHead>Nome</TableHead>
                <TableHead className="w-[300px]">Descrição</TableHead>
                <TableHead className="w-[150px] text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {supporters.map((supporter) => (
                <TableRow key={supporter.id}>
                  <TableCell className="font-medium">{supporter.id}</TableCell>
                  <TableCell>
                    <img 
                      src={supporter.image} 
                      alt={supporter.name}
                      className="h-12 object-contain"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{supporter.name}</TableCell>
                  <TableCell className="truncate max-w-[300px]">
                    {supporter.description}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleEdit(supporter)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDeleteClick(supporter)}
                      >
                        <Trash2 className="h-4 w-4" />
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
      <SupporterFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        supporter={selectedSupporter}
        onSubmit={handleSubmit}
      />

      {/* Diálogo de confirmação de exclusão */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o apoiador "{supporterToDelete?.name}"? 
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

export default Supporters;
