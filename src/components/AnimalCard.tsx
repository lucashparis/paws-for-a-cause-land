
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export interface AnimalProps {
  id: number;
  name: string;
  type: string;
  age: string;
  gender: string;
  size: string;
  image: string;
}

const AnimalCard = ({ animal }: { animal: AnimalProps }) => {
  const [liked, setLiked] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const toggleLike = () => {
    setLiked(!liked);
  };

  // Default images by animal type
  const getDefaultImage = () => {
    if (animal.type.toLowerCase() === "gato") {
      return "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=75";
    } else if (animal.type.toLowerCase() === "cachorro") {
      return "https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb?auto=format&fit=crop&w=600&q=75";
    } else {
      return "https://images.unsplash.com/photo-1517022812141-23620dba5c23?auto=format&fit=crop&w=600&q=75";
    }
  };

  return (
    <Card className="overflow-hidden shadow-lg transition-transform duration-200 hover:scale-[1.03]">
      <div className="relative">
        <img 
          src={imageError ? getDefaultImage() : animal.image.replace("w=1200", "w=600")}
          alt={animal.name}
          onError={() => setImageError(true)}
          className="h-48 w-full object-cover"
        />
        <button
          onClick={toggleLike}
          aria-label={`Favoritar ${animal.name}`}
          aria-pressed={liked}
          className="absolute right-2 top-2 rounded-full bg-white/80 p-1.5 hover:bg-white"
        >
          <Heart
            size={18}
            className={liked ? "fill-red-500 text-red-500" : "text-gray-500"}
          />
        </button>
      </div>
      <CardContent className="p-4">
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{animal.name}</h3>
          <Badge variant="outline" className="bg-amber-50 text-amber-700">
            {animal.type}
          </Badge>
        </div>
        
        <div className="mb-4 flex flex-wrap gap-1">
          <Badge variant="secondary" className="bg-gray-100">
            {animal.age}
          </Badge>
          <Badge variant="secondary" className="bg-gray-100">
            {animal.gender}
          </Badge>
          <Badge variant="secondary" className="bg-gray-100">
            {animal.size}
          </Badge>
        </div>
        
        <Link to={`/animal/${animal.id}`} className="block">
          <Button className="w-full bg-orange-500 hover:bg-orange-600">
            Conhecer
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default AnimalCard;
