import { useState, useEffect } from 'react';
import {
  CalculatorInput,
  CalculatorOutput,
  MonthlyScheduleData,
} from "../types";
import { freeRewardsData, cashRewardsData } from '../data/constants';

const initialInputs: CalculatorInput = {
  currentBalance: 0,
  freeRewards: freeRewardsData.reduce((acc, reward) => {
    acc[reward.id] = { amount: reward.defaultValue, frequency: reward.frequency };
    return acc;
  }, {} as CalculatorInput['freeRewards']),
  cashRewards: cashRewardsData.reduce((acc, reward) => {
    acc[reward.id] = { days: reward.defaultDays };
    return acc;
  }, {} as CalculatorInput['cashRewards']),
  scheduleDate: '',
  monthlySchedule: {},
};

const initialOutputs: CalculatorOutput = {
  scheduledBalance: 0,
  currentMonthBalance: 0,
  monthlyFarm: 0,
  scheduleData: [],
};

export const useCalculatorState = () => {
  const [inputs, setInputs] = useState<CalculatorInput>(initialInputs);
  const [outputs, setOutputs] = useState<CalculatorOutput>(initialOutputs);

  useEffect(() => {
    calculateAll();
  }, [inputs]);

  const handleInputChange = (
    category: keyof CalculatorInput,
    field: string,
    value: string | number,
    subfield?: string
  ) => {
    setInputs((prevInputs) => {
      const newInputs = { ...prevInputs };
      if (subfield) {
        const categoryObject = newInputs[category] as any;
        if (!categoryObject[field]) {
          categoryObject[field] = {};
        }
        categoryObject[field][subfield] = value;
      } else {
        (newInputs as any)[category] = value;
      }
      return newInputs;
    });
  };

  const calculateAll = () => {
    // Calculate Monthly Farm
    let monthlyFarm = 0;
    Object.entries(inputs.freeRewards).forEach(([key, reward]) => {
      const rewardData = freeRewardsData.find((r) => r.id === key);
      if (rewardData) {
        const amount = Number(reward.amount) || 0;
        if (reward.frequency === "Diário") {
          monthlyFarm += amount * 30;
        } else if (reward.frequency === "Semanal") {
          monthlyFarm += amount * (30 / 7);
        } else if (reward.frequency === "Quinzenal") {
          monthlyFarm += amount * (30 / 15);
        }
      }
    });

    Object.entries(inputs.cashRewards).forEach(([key, reward]) => {
      const rewardData = cashRewardsData.find((r) => r.id === key);
      if (rewardData) {
        monthlyFarm += rewardData.amount * (Number(reward.days) || 0);
      }
    });

    // Calculate Projections
    const dailyIncome = monthlyFarm / 30;

    // Scheduled balance
    let scheduledBalance = Number(inputs.currentBalance) || 0;
    if (inputs.scheduleDate) {
      const today = new Date();
      const scheduleDate = new Date(inputs.scheduleDate);
      const diffTime = Math.abs(scheduleDate.getTime() - today.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      scheduledBalance += diffDays * dailyIncome;
    }

    // Current month balance
    const today = new Date();
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    const remainingDays = endOfMonth.getDate() - today.getDate();
    const currentMonthBalance =
      (Number(inputs.currentBalance) || 0) + remainingDays * dailyIncome;

    // Calculate Individual Schedule Table
    const scheduleData: MonthlyScheduleData[] = [];
    let currentBalance = Number(inputs.currentBalance) || 0;
    const now = new Date();

    for (let i = 0; i < 12; i++) {
        const monthDate = new Date(now.getFullYear(), now.getMonth() + i, 1);
        const monthName = monthDate.toLocaleString('pt-BR', { month: 'long' });
        const year = monthDate.getFullYear();
        const monthKey = `${monthName.toLowerCase()}${year}`;
        
        const expense = inputs.monthlySchedule[monthKey]?.expense || 0;
        const spins = inputs.monthlySchedule[monthKey]?.spins || 0;
        const tickets = inputs.monthlySchedule[monthKey]?.tickets || 0;

        if (i > 0) {
            const previousExpense = Number(scheduleData[i-1].expense) || 0;
            currentBalance += monthlyFarm - previousExpense;
        }

        scheduleData.push({
            month: `${monthName}/${year}`,
            balance: Math.floor(currentBalance),
            expense,
            spins,
            tickets,
        });
    }


    setOutputs({
      monthlyFarm: Math.floor(monthlyFarm),
      scheduledBalance: Math.floor(scheduledBalance),
      currentMonthBalance: Math.floor(currentMonthBalance),
      scheduleData,
    });
  };

  return { inputs, outputs, handleInputChange, calculateAll };
};
