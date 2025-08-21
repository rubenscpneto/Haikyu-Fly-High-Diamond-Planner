import React from "react";
import { futureReleasesData } from "../data/constants.ts";

const FutureReleases: React.FC = () => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">LANÇAMENTOS FUTUROS</h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="p-2 border">Data de lançamento</th>
            <th className="p-2 border">Personagem</th>
          </tr>
        </thead>
        <tbody>
          {futureReleasesData.map((release, index) => (
            <tr key={index}>
              <td className="p-2 border">{release.date}</td>
              <td className="p-2 border">{release.character}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FutureReleases;
