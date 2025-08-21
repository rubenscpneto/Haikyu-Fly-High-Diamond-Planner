import React from "react";

const Projections: React.FC<any> = ({ inputs, outputs, handleInputChange }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">PROJEÇÕES DE SALDO</h2>
      <div className="mb-2">
        <label>Calcular saldo para a data:</label>
        <input
          type="date"
          value={inputs.scheduleDate}
          onChange={(e) =>
            handleInputChange("scheduleDate", "scheduleDate", e.target.value)
          }
          className="p-2 border rounded ml-2 bg-gray-600 border-gray-500 text-white"
        />
        <span className="ml-4">Seu saldo será: {outputs.scheduledBalance}</span>
      </div>
      <div>
        <label>Saldo no final do mês atual:</label>
        <span className="ml-4">{outputs.currentMonthBalance}</span>
      </div>
    </div>
  );
};

export default Projections;
