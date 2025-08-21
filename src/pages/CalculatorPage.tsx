import React from "react";
import { useCalculatorState } from "../hooks/useCalculatorState";
import FreeRewards from "../components/FreeRewards";
import CashRewards from "../components/CashRewards";
import Projections from "../components/Projections";
import MonthlyFarm from "../components/MonthlyFarm";
import MonthlySchedule from "../components/MonthlySchedule";
import FutureReleases from "../components/FutureReleases";

const CalculatorPage = () => {
  const { inputs, outputs, handleInputChange, calculateAll } =
    useCalculatorState();

  return (
    <div className="bg-gray-800 text-gray-200 min-h-screen">
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold text-center mb-6">
          Haikyuu!! Fly High - Planejador de Diamantes
        </h1>

        <div className="bg-gray-700 p-4 rounded-lg mb-6 w-1/2 mx-auto">
          <label
            htmlFor="currentBalance"
            className="block text-lg font-medium mb-2"
          >
            Saldo de Diamantes Atual
          </label>
          <div className="flex items-center">
            <input
              type="number"
              id="currentBalance"
              value={inputs.currentBalance}
              onChange={(e) =>
                handleInputChange(
                  "currentBalance",
                  "currentBalance",
                  e.target.value
                )
              }
              className="p-2 border rounded w-full bg-gray-600 border-gray-500 text-white"
            />
            <button
              onClick={calculateAll}
              className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded ml-4 whitespace-nowrap"
            >
              Calcular
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-gray-700 p-4 rounded-lg">
              <FreeRewards
                inputs={inputs}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="bg-gray-700 p-4 rounded-lg">
              <CashRewards
                inputs={inputs}
                handleInputChange={handleInputChange}
              />
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-gray-700 p-4 rounded-lg">
              <Projections
                inputs={inputs}
                outputs={outputs}
                handleInputChange={handleInputChange}
              />
            </div>
            <div className="bg-gray-700 p-4 rounded-lg">
              <MonthlyFarm outputs={outputs} />
            </div>
            <div className="bg-gray-700 p-4 rounded-lg">
              <FutureReleases />
            </div>
          </div>
        </div>

        <div className="mt-6 bg-gray-700 p-4 rounded-lg">
          <MonthlySchedule
            outputs={outputs}
            handleInputChange={handleInputChange}
          />
        </div>
      </div>
    </div>
  );
};

export default CalculatorPage;
