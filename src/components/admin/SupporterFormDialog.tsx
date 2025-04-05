
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import SupporterForm, { SupporterFormValues } from "./SupporterForm";

export interface SupporterProps {
  id: number;
  name: string;
  description: string;
  image: string;
}

interface SupporterFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  supporter?: SupporterProps;
  onSubmit: (data: SupporterFormValues) => void;
}

const SupporterFormDialog = ({
  open,
  onOpenChange,
  supporter,
  onSubmit,
}: SupporterFormDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {supporter ? "Editar Apoiador" : "Adicionar Novo Apoiador"}
          </DialogTitle>
        </DialogHeader>
        <SupporterForm
          initialData={supporter}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default SupporterFormDialog;
