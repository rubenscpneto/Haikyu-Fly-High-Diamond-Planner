import React from "react";
import { freeRewardsData } from "../data/constants";

const FreeRewards: React.FC<any> = ({ inputs, handleInputChange }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">RECOMPENSAS FREE</h2>
      {freeRewardsData.map((reward) => (
        <div
          key={reward.id}
          className="grid grid-cols-3 items-center mb-2 gap-4"
        >
          <label className="col-span-1">{reward.title}</label>
          <input
            type="number"
            value={inputs.freeRewards[reward.id]?.amount || ""}
            onChange={(e) =>
              handleInputChange(
                "freeRewards",
                reward.id,
                e.target.value,
                "amount"
              )
            }
            className="w-full p-2 border rounded bg-gray-600 border-gray-500 text-white"
          />
          <span className="text-gray-400">{reward.frequency}</span>
        </div>
      ))}
    </div>
  );
};

export default FreeRewards;
