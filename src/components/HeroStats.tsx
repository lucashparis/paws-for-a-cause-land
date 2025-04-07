
import React from "react";
import { Card, CardContent } from "@/components/ui/card";

interface StatItemProps {
  value: string;
  label: string;
}

const StatItem = ({ value, label }: StatItemProps) => (
  <Card className="shadow-sm">
    <CardContent className="p-4 text-center">
      <h3 className="text-3xl font-bold text-orange-500">{value}</h3>
      <p className="mt-1 text-gray-600">{label}</p>
    </CardContent>
  </Card>
);

const HeroStats = () => {
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
      <StatItem value="250+" label="Adoções realizadas" />
      <StatItem value="15+" label="Parceiros" />
      <StatItem value="50+" label="Voluntários" />
      <StatItem value="100%" label="Dedicação" />
    </div>
  );
};

export default HeroStats;
