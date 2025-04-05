
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

// Define o esquema de validação
const supporterFormSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  description: z.string().min(1, "Descrição é obrigatória"),
  image: z.string().optional(),
});

export type SupporterFormValues = z.infer<typeof supporterFormSchema>;

interface SupporterProps {
  id: number;
  name: string;
  description: string;
  image: string;
}

interface SupporterFormProps {
  initialData?: SupporterProps;
  onSubmit: (data: SupporterFormValues) => void;
  onCancel: () => void;
}

const SupporterForm = ({
  initialData,
  onSubmit,
  onCancel,
}: SupporterFormProps) => {
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialData?.image || null
  );

  const form = useForm<SupporterFormValues>({
    resolver: zodResolver(supporterFormSchema),
    defaultValues: {
      name: initialData?.name || "",
      description: initialData?.description || "",
      image: initialData?.image || "",
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        form.setValue("image", result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input placeholder="Nome do apoiador" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Descrição do apoiador"
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormItem>
          <FormLabel>Imagem</FormLabel>
          <div className="grid gap-2">
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="cursor-pointer"
            />
            {imagePreview && (
              <div className="mt-2">
                <p className="text-sm text-muted-foreground mb-2">Prévia:</p>
                <img
                  src={imagePreview}
                  alt="Prévia"
                  className="h-32 object-contain rounded-md bg-muted"
                />
              </div>
            )}
          </div>
        </FormItem>

        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={onCancel} type="button">
            Cancelar
          </Button>
          <Button type="submit">Salvar</Button>
        </div>
      </form>
    </Form>
  );
};

export default SupporterForm;
