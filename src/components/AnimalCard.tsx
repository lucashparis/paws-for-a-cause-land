
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link } from "react-router-dom";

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
      return "https://source.unsplash.com/photo-1573865526739-10659fec78a5";
    } else if (animal.type.toLowerCase() === "cachorro") {
      return "https://source.unsplash.com/photo-1583512603805-3cc6b41f3edb";
    } else {
      return "https://source.unsplash.com/photo-1517022812141-23620dba5c23";
    }
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover-scale">
      <div className="relative">
        <img 
          src={imageError ? getDefaultImage() : animal.image} 
          alt={animal.name}
          className="w-full h-48 object-cover"
          onError={() => setImageError(true)}
        />
        <button 
          onClick={toggleLike}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white"
        >
          <Heart 
            className={`w-5 h-5 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} 
          />
        </button>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-lg">{animal.name}</h3>
          <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">
            {animal.type}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
            {animal.age}
          </span>
          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
            {animal.gender}
          </span>
          <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
            {animal.size}
          </span>
        </div>
        <Link to={`/animal/${animal.id}`}>
          <Button className="w-full">Conhecer</Button>
        </Link>
      </div>
    </div>
  );
};

export default AnimalCard;
