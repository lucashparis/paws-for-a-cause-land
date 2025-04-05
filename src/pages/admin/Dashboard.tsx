
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Dados de exemplo para os gráficos
const adoptionData = [
  { name: 'Jan', adotados: 4, disponíveis: 12 },
  { name: 'Fev', adotados: 6, disponíveis: 10 },
  { name: 'Mar', adotados: 8, disponíveis: 14 },
  { name: 'Abr', adotados: 10, disponíveis: 8 },
  { name: 'Mai', adotados: 12, disponíveis: 6 },
  { name: 'Jun', adotados: 9, disponíveis: 9 },
];

const animalTypeData = [
  { name: 'Cachorros', value: 45 },
  { name: 'Gatos', value: 30 },
  { name: 'Aves', value: 15 },
  { name: 'Outros', value: 10 },
];

const COLORS = ['#ff8042', '#0088FE', '#00C49F', '#FFBB28'];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg mb-2">Total de Animais</h3>
          <p className="text-3xl font-bold">142</p>
          <p className="text-green-500 text-sm mt-1">+8 nesta semana</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg mb-2">Adoções Realizadas</h3>
          <p className="text-3xl font-bold">87</p>
          <p className="text-green-500 text-sm mt-1">+12 neste mês</p>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg mb-2">Animais Disponíveis</h3>
          <p className="text-3xl font-bold">55</p>
          <p className="text-orange-500 text-sm mt-1">-4 nesta semana</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg mb-4">Status de Adoções</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={adoptionData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="adotados" fill="#8884d8" />
                <Bar dataKey="disponíveis" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="font-semibold text-lg mb-4">Tipos de Animais</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={animalTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {animalTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
