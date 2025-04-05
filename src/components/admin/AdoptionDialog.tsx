
import { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ExtendedAnimalProps } from "./AnimalForm";
import { HeroProps } from "./HeroForm";
import { toast } from "sonner";
import { Search } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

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
  const [selectedAnimalId, setSelectedAnimalId] = useState<number | null>(null);
  const [selectedHeroId, setSelectedHeroId] = useState<number | null>(null);
  const [animalSearchTerm, setAnimalSearchTerm] = useState<string>("");
  const [heroSearchTerm, setHeroSearchTerm] = useState<string>("");
  
  // Reset the selections when modal is opened
  useEffect(() => {
    if (open) {
      setSelectedAnimalId(null);
      setSelectedHeroId(null);
      setAnimalSearchTerm("");
      setHeroSearchTerm("");
    }
  }, [open]);
  
  // Filter only animals that haven't been adopted yet
  const availableAnimals = animals.filter(animal => !animal.adopted);
  
  // Filter animals by search term
  const filteredAnimals = availableAnimals.filter(animal => 
    animal.name.toLowerCase().includes(animalSearchTerm.toLowerCase()) ||
    animal.type.toLowerCase().includes(animalSearchTerm.toLowerCase())
  );
  
  // Filter heroes by search term
  const filteredHeroes = heroes.filter(hero => 
    hero.name.toLowerCase().includes(heroSearchTerm.toLowerCase())
  );

  const handleSubmit = () => {
    if (!selectedAnimalId || !selectedHeroId) {
      toast.error("Por favor, selecione um animal e um herói");
      return;
    }

    onAdopt(selectedAnimalId, selectedHeroId);
    onOpenChange(false);
  };

  // Get the selected animal and hero objects
  const selectedAnimal = animals.find(animal => animal.id === selectedAnimalId);
  const selectedHero = heroes.find(hero => hero.id === selectedHeroId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Adotar Animal</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Animal</Label>
            {selectedAnimal ? (
              <div className="flex items-center gap-2 p-2 border rounded-md">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedAnimal.image} alt={selectedAnimal.name} />
                  <AvatarFallback>{selectedAnimal.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedAnimal.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedAnimal.type}</p>
                </div>
                <Button 
                  variant="ghost" 
                  className="ml-auto" 
                  size="sm"
                  onClick={() => setSelectedAnimalId(null)}
                >
                  Alterar
                </Button>
              </div>
            ) : (
              <Command className="rounded-md border shadow-md">
                <CommandInput 
                  placeholder="Buscar animal por nome ou tipo..." 
                  className="h-9"
                  value={animalSearchTerm}
                  onValueChange={setAnimalSearchTerm}
                />
                <CommandList>
                  <CommandEmpty>Nenhum animal encontrado.</CommandEmpty>
                  <CommandGroup>
                    {filteredAnimals.map((animal) => (
                      <CommandItem
                        key={animal.id}
                        onSelect={() => {
                          setSelectedAnimalId(animal.id);
                          setAnimalSearchTerm("");
                        }}
                        className="flex items-center gap-2 p-2"
                      >
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={animal.image} alt={animal.name} />
                          <AvatarFallback>{animal.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{animal.name}</p>
                          <p className="text-sm text-muted-foreground">{animal.type}</p>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            )}
          </div>
          
          <div className="space-y-2">
            <Label>Herói</Label>
            {selectedHero ? (
              <div className="flex items-center gap-2 p-2 border rounded-md">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedHero.image} alt={selectedHero.name} />
                  <AvatarFallback>{selectedHero.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedHero.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedHero.phone}</p>
                </div>
                <Button 
                  variant="ghost" 
                  className="ml-auto" 
                  size="sm"
                  onClick={() => setSelectedHeroId(null)}
                >
                  Alterar
                </Button>
              </div>
            ) : (
              <Command className="rounded-md border shadow-md">
                <CommandInput 
                  placeholder="Buscar herói por nome..." 
                  className="h-9"
                  value={heroSearchTerm}
                  onValueChange={setHeroSearchTerm}
                />
                <CommandList>
                  <CommandEmpty>Nenhum herói encontrado.</CommandEmpty>
                  <CommandGroup>
                    {filteredHeroes.map((hero) => (
                      <CommandItem
                        key={hero.id}
                        onSelect={() => {
                          setSelectedHeroId(hero.id);
                          setHeroSearchTerm("");
                        }}
                        className="flex items-center gap-2 p-2"
                      >
                        <Avatar className="h-9 w-9">
                          <AvatarImage src={hero.image} alt={hero.name} />
                          <AvatarFallback>{hero.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{hero.name}</p>
                          <p className="text-sm text-muted-foreground">{hero.phone}</p>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={!selectedAnimalId || !selectedHeroId}>
            Confirmar Adoção
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AdoptionDialog;
