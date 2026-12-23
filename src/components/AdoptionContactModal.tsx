
import { Phone, Mail } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface AdoptionContactModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  animalName: string;
}

const AdoptionContactModal = ({
  open,
  onOpenChange,
  animalName,
}: AdoptionContactModalProps) => {
  const phoneNumber = "(11) 90000-0000";
  const email = "contato@patinhas.org";

  // Formata o número para link do WhatsApp
  const whatsappNumber = phoneNumber.replace(/\D/g, "");
  const whatsappMessage = `Olá! Gostaria de adotar o animal ${animalName}.`;
  const whatsappLink = `https://wa.me/55${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">Quer adotar?</DialogTitle>
          <DialogDescription className="text-center">
            Entre em contato conosco por um dos canais abaixo para iniciar o processo de adoção do {animalName}.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <div className="bg-green-500 text-white p-3 rounded-full">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <p className="font-medium">WhatsApp</p>
                <p className="text-gray-500">{phoneNumber}</p>
              </div>
            </a>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <a 
              href={`mailto:${email}?subject=Adoção do ${animalName}`} 
              className="flex items-center gap-3"
            >
              <div className="bg-blue-500 text-white p-3 rounded-full">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <p className="font-medium">E-mail</p>
                <p className="text-gray-500">{email}</p>
              </div>
            </a>
          </div>
        </div>
        
        <div className="flex justify-center">
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
          >
            Fechar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AdoptionContactModal;
