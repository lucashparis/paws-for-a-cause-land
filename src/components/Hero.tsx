
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="py-16 md:py-24 bg-gradient-to-b from-white to-orange-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800">
              Ajude a transformar <span className="text-orange-500">vidas</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg">
              Adote um amigo de quatro patas e faça a diferença. Centenas de animais estão esperando por um lar amoroso.
            </p>
            <div className="flex gap-4 pt-4">
              <Button className="bg-orange-500 hover:bg-orange-600 text-lg px-8 py-6">Adote Agora</Button>
              <Button variant="outline" className="border-orange-500 text-orange-500 hover:text-orange-600 hover:border-orange-600 text-lg px-8 py-6">
                Saiba Mais
              </Button>
            </div>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0">
            <div className="relative">
              <div className="bg-orange-500 rounded-full w-72 h-72 md:w-96 md:h-96 absolute -top-6 -left-6 opacity-10"></div>
              <img 
                src="https://source.unsplash.com/photo-1535268647677-300dbf3d78d1" 
                alt="Kitten looking for home" 
                className="w-full h-auto rounded-2xl relative z-10 shadow-lg"
              />
              <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4 z-20">
                <p className="font-bold text-orange-500 text-lg">150+ Animais</p>
                <p className="text-gray-600">Esperando um lar</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500">250+</h3>
            <p className="text-gray-600 mt-2">Adoções realizadas</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500">15+</h3>
            <p className="text-gray-600 mt-2">Parceiros</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500">50+</h3>
            <p className="text-gray-600 mt-2">Voluntários</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-orange-500">100%</h3>
            <p className="text-gray-600 mt-2">Dedicação</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
