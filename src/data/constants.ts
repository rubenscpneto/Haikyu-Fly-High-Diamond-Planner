// src/data/constants.ts

export const banner1Data = ["Ushijima UR", "Bokuto UR", "Miya Atsumu UR", "Korai UR", "Kageyama UR", "Kenma SP", "Sugawara SP", "Akaashi SP", "Sakusa SP", "Tsukishima SP", "", ""];
export const rebanner1Data = ["", "", "", "Bokuto", "", "", "Ushijima", "Atsumu", "Kuroo", "", "", ""];
export const banner2Data = ["Kuroo UR", "Oikawa UR", "Miya Osamu UR", "Koro UR", "Hinata SP", "Nishinoya SP", "Bokuto SP", "Aone SP", "Motoya UR", "Kuroo SP", "", ""];
export const rebanner2Data = ["", "Ushijima", "Kuroo", "", "Miya Osamu", "Oikawa", "Korai", "Kageyama", "", "", "", ""];

export const futureReleasesData = [
    { date: "14/08/2025", character: "Kuroo UR" },
    { date: "28/08/2025", character: "Bokuto UR" },
    { date: "11/09/2025", character: "Oikawa UR" },
    { date: "25/09/2025", character: "Atsumu UR" },
    { date: "09/10/2025", character: "Osamu UR" },
    { date: "23/10/2025", character: "Hoshiumi UR" },
    { date: "06/11/2025", character: "Hirugami UR" },
    { date: "20/11/2025", character: "Kageyama UR" },
    { date: "04/12/2025", character: "Hinata SP" },
    { date: "18/12/2025", character: "Kenma SP" },
    { date: "01/01/2026", character: "Nishinoya SP" },
    { date: "15/01/2026", character: "Sugawara SP" },
    { date: "29/01/2026", character: "Bokuto SP" },
    { date: "12/02/2026", character: "Akaashi SP" },
    { date: "26/02/2026", character: "Aone SP" },
    { date: "12/03/2026", character: "Sakusa UR" },
    { date: "26/03/2026", character: "Komori UR" },
    { date: "09/04/2026", character: "Tsukishima SP" },
    { date: "23/04/2026", character: "Kuroo SP" },
];

export interface FreeReward {
  id: string;
  title: string;
  defaultValue: number;
  frequency: 'Diário' | 'Semanal' | 'Quinzenal';
}

export interface CashReward {
  id: string;
  title: string;
  amount: number;
  defaultDays: number;
}

export const freeRewardsData: FreeReward[] = [
  { id: 'trainingProgram', title: 'Programa de Treinamento', defaultValue: 75, frequency: 'Diário' },
  { id: 'dailyMission', title: 'Missão Diária', defaultValue: 60, frequency: 'Diário' },
  { id: 'weeklyMission', title: 'Missão Semanal', defaultValue: 100, frequency: 'Semanal' },
  { id: 'maxChallenge', title: 'Desafio Máximo', defaultValue: 15, frequency: 'Diário' },
  { id: 'maxChallengeRank', title: 'Desafio Máximo Ranking', defaultValue: 15, frequency: 'Diário' },
  { id: 'casualGames', title: 'Jogos Casuais', defaultValue: 150, frequency: 'Semanal' },
  { id: 'quiz', title: 'Quiz', defaultValue: 10, frequency: 'Diário' },
  { id: 'exercises', title: 'Exercícios', defaultValue: 20, frequency: 'Diário' },
  { id: 'weekendBonus', title: 'Bonus Fim de Semana', defaultValue: 120, frequency: 'Semanal' },
  { id: 'matchSequence', title: 'Sequência de Partidas', defaultValue: 560, frequency: 'Quinzenal' },
  { id: 'specialtyTest', title: 'Teste de Especialidade', defaultValue: 240, frequency: 'Semanal' },
];

export const cashRewardsData: CashReward[] = [
    { id: 'monthlyPass', title: 'Passe Mensal', amount: 90, defaultDays: 0 },
    { id: 'premiumPass', title: 'Passe Mensal Premium', amount: 100, defaultDays: 0 },
    { id: 'dailyConversion80', title: 'Conversão Diária 80', amount: 80, defaultDays: 0 },
    { id: 'dailyConversion60', title: 'Conversão Diária 60', amount: 60, defaultDays: 0 },
];
