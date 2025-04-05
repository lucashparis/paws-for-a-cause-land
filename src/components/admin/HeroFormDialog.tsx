
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import HeroForm, { HeroFormValues, HeroProps } from "./HeroForm";

interface HeroFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  hero?: HeroProps;
  onSubmit: (data: HeroFormValues) => void;
}

const HeroFormDialog = ({
  open,
  onOpenChange,
  hero,
  onSubmit,
}: HeroFormDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {hero ? "Editar Herói" : "Adicionar Novo Herói"}
          </DialogTitle>
        </DialogHeader>
        <HeroForm
          initialData={hero}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default HeroFormDialog;
