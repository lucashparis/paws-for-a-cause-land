
import React, { useState } from "react";
import { Link } from "react-router-dom";
// Import MUI components individually to avoid bundling issues
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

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
    <Card 
      sx={{ 
        borderRadius: 2, 
        overflow: "hidden", 
        boxShadow: 3,
        transition: "transform 0.2s",
        "&:hover": {
          transform: "scale(1.03)"
        }
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          height="192"
          image={imageError ? getDefaultImage() : animal.image}
          alt={animal.name}
          onError={() => setImageError(true)}
          sx={{ objectFit: "cover" }}
        />
        <IconButton
          onClick={toggleLike}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 1)",
            },
          }}
          size="small"
        >
          {liked ? (
            <FavoriteIcon sx={{ color: "red" }} />
          ) : (
            <FavoriteBorderIcon sx={{ color: "gray" }} />
          )}
        </IconButton>
      </Box>
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
          <Typography variant="h6" component="h3">{animal.name}</Typography>
          <Chip 
            label={animal.type}
            size="small"
            sx={{ 
              backgroundColor: "rgba(255, 152, 0, 0.1)",
              color: "orange",
              fontWeight: 500
            }}
          />
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
          <Chip 
            label={animal.age}
            size="small"
            variant="outlined"
            sx={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
          />
          <Chip 
            label={animal.gender}
            size="small"
            variant="outlined"
            sx={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
          />
          <Chip 
            label={animal.size}
            size="small"
            variant="outlined"
            sx={{ backgroundColor: "rgba(0, 0, 0, 0.05)" }}
          />
        </Box>
        <Link to={`/animal/${animal.id}`} style={{ textDecoration: "none" }}>
          <Button 
            variant="contained" 
            fullWidth
            sx={{ 
              backgroundColor: "#f97316", 
              "&:hover": {
                backgroundColor: "#ea580c"
              }
            }}
          >
            Conhecer
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default AnimalCard;
