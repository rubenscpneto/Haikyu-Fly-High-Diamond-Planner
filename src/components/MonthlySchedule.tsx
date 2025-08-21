import React from "react";
import {
  banner1Data,
  rebanner1Data,
  banner2Data,
  rebanner2Data,
} from "../data/constants.ts";

const MonthlySchedule: React.FC<any> = ({ outputs, handleInputChange }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">CRONOGRAMA INDIVIDUAL</h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="p-2 border border-gray-600">Mês</th>
            <th className="p-2 border border-gray-600">Saldo</th>
            <th className="p-2 border border-gray-600">Gasto</th>
            <th className="p-2 border border-gray-600">Giros</th>
            <th className="p-2 border border-gray-600">Tickets</th>
            <th className="p-2 border border-gray-600">Banner 1</th>
            <th className="p-2 border border-gray-600">Rebanner</th>
            <th className="p-2 border border-gray-600">Banner 2</th>
            <th className="p-2 border border-gray-600">Rebanner</th>
          </tr>
        </thead>
        <tbody>
          {outputs.scheduleData.map((row: any, index: number) => {
            const monthKey = `${row.month.split("/")[0].toLowerCase()}${
              row.month.split("/")[1]
            }`;
            return (
              <tr key={index}>
                <td className="p-2 border border-gray-600">{row.month}</td>
                <td className="p-2 border border-gray-600">{row.balance}</td>
                <td className="p-2 border border-gray-600">
                  <input
                    type="number"
                    value={row.expense}
                    onChange={(e) =>
                      handleInputChange(
                        "monthlySchedule",
                        monthKey,
                        e.target.value,
                        "expense"
                      )
                    }
                    className="w-full p-1 border rounded bg-gray-600 border-gray-500 text-white"
                  />
                </td>
                <td className="p-2 border border-gray-600">
                  <input
                    type="number"
                    value={row.spins}
                    onChange={(e) =>
                      handleInputChange(
                        "monthlySchedule",
                        monthKey,
                        e.target.value,
                        "spins"
                      )
                    }
                    className="w-full p-1 border rounded bg-gray-600 border-gray-500 text-white"
                  />
                </td>
                <td className="p-2 border border-gray-600">
                  <input
                    type="number"
                    value={row.tickets}
                    onChange={(e) =>
                      handleInputChange(
                        "monthlySchedule",
                        monthKey,
                        e.target.value,
                        "tickets"
                      )
                    }
                    className="w-full p-1 border rounded bg-gray-600 border-gray-500 text-white"
                  />
                </td>
                <td className="p-2 border border-gray-600">
                  {banner1Data[index % banner1Data.length]}
                </td>
                <td className="p-2 border border-gray-600">
                  {rebanner1Data[index % rebanner1Data.length]}
                </td>
                <td className="p-2 border border-gray-600">
                  {banner2Data[index % banner2Data.length]}
                </td>
                <td className="p-2 border border-gray-600">
                  {rebanner2Data[index % rebanner2Data.length]}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default MonthlySchedule;
