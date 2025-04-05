
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AnimalForm from "./AnimalForm";
import { AnimalProps } from "@/components/AnimalCard";

interface AnimalFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  animal?: AnimalProps;
  onSubmit: (data: any) => void;
}

const AnimalFormDialog = ({
  open,
  onOpenChange,
  animal,
  onSubmit,
}: AnimalFormDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {animal ? "Editar Animal" : "Adicionar Novo Animal"}
          </DialogTitle>
        </DialogHeader>
        <AnimalForm
          initialData={animal}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default AnimalFormDialog;
