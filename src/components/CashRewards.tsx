import React from "react";
import { cashRewardsData } from "../data/constants";

const CashRewards: React.FC<any> = ({ inputs, handleInputChange }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">RECOMPENSAS CASH</h2>
      {cashRewardsData.map((reward) => (
        <div
          key={reward.id}
          className="grid grid-cols-3 items-center mb-2 gap-4"
        >
          <label className="col-span-2">{`${reward.title} (${reward.amount})`}</label>
          <input
            type="number"
            min="0"
            max="30"
            value={inputs.cashRewards[reward.id]?.days || ""}
            onChange={(e) =>
              handleInputChange(
                "cashRewards",
                reward.id,
                e.target.value,
                "days"
              )
            }
            className="w-full p-2 border rounded bg-gray-600 border-gray-500 text-white"
            placeholder="dias"
          />
        </div>
      ))}
    </div>
  );
};

export default CashRewards;
