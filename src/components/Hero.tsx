
import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import HeroStats from "./HeroStats";

const Hero = () => {
  return (
    <section 
      id="home" 
      className="bg-gradient-to-b from-white to-orange-50 py-10 md:py-16"
    >
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
              Ajude a transformar <span className="text-orange-500">vidas</span>
            </h1>
            
            <p className="mt-4 max-w-lg text-lg text-gray-600">
              Adote um amigo de quatro patas e faça a diferença. Centenas de animais estão esperando por um lar amoroso.
            </p>
            
            <div className="mt-8 flex gap-4">
              <Button 
                size="lg" 
                className="bg-orange-500 px-6 text-lg hover:bg-orange-600"
              >
                Adote Agora
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-orange-500 px-6 text-lg text-orange-500 hover:border-orange-600 hover:text-orange-600"
              >
                Saiba Mais
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -left-6 -top-6 h-[18rem] w-[18rem] rounded-full bg-orange-500 opacity-10 md:h-[24rem] md:w-[24rem]" />
            
            <img
              src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=75"
              alt="Gato à espera de um lar"
              className="relative z-10 aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
            />
            
            <Card className="absolute -bottom-4 -right-4 z-20 p-4 shadow-lg">
              <p className="font-bold text-orange-500">150+ Animais</p>
              <p className="text-sm text-gray-600">Esperando um lar</p>
            </Card>
          </div>
        </div>
        
        <HeroStats />
      </div>
    </section>
  );
};

export default Hero;
