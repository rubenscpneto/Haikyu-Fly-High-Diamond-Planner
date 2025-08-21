import React from "react";

const MonthlyFarm: React.FC<any> = ({ outputs }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">FARM MENSAL</h2>
      <span>Total farmado em 30 dias: {outputs.monthlyFarm}</span>
    </div>
  );
};

export default MonthlyFarm;
