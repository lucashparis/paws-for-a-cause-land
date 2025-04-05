
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ExtendedAnimalProps } from "./AnimalForm";
import { HeroProps } from "./HeroForm";
import { toast } from "sonner";

interface AdoptionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  animals: ExtendedAnimalProps[];
  heroes: HeroProps[];
  onAdopt: (animalId: number, heroId: number) => void;
}

const AdoptionDialog = ({
  open,
  onOpenChange,
  animals,
  heroes,
  onAdopt,
}: AdoptionDialogProps) => {
  const [selectedAnimalId, setSelectedAnimalId] = useState<string>("");
  const [selectedHeroId, setSelectedHeroId] = useState<string>("");
  
  // Filter only animals that haven't been adopted yet
  const availableAnimals = animals.filter(animal => !animal.adopted);

  const handleSubmit = () => {
    if (!selectedAnimalId || !selectedHeroId) {
      toast.error("Por favor, selecione um animal e um herói");
      return;
    }

    onAdopt(Number(selectedAnimalId), Number(selectedHeroId));
    setSelectedAnimalId("");
    setSelectedHeroId("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Adotar Animal</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="animal">Animal</Label>
            <Select
              value={selectedAnimalId}
              onValueChange={setSelectedAnimalId}
            >
              <SelectTrigger id="animal">
                <SelectValue placeholder="Selecione um animal" />
              </SelectTrigger>
              <SelectContent>
                {availableAnimals.length > 0 ? (
                  availableAnimals.map((animal) => (
                    <SelectItem key={animal.id} value={animal.id.toString()}>
                      {animal.name} ({animal.type})
                    </SelectItem>
                  ))
                ) : (
                  <SelectItem value="none" disabled>
                    Não há animais disponíveis para adoção
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hero">Herói</Label>
            <Select
              value={selectedHeroId}
              onValueChange={setSelectedHeroId}
            >
              <SelectTrigger id="hero">
                <SelectValue placeholder="Selecione um herói" />
              </SelectTrigger>
              <SelectContent>
                {heroes.map((hero) => (
                  <SelectItem key={hero.id} value={hero.id.toString()}>
                    {hero.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>
            Confirmar Adoção
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AdoptionDialog;
