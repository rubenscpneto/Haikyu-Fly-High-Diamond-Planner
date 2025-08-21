export interface CalculatorInput {
  currentBalance: number | '';
  freeRewards: {
    [key: string]: {
      amount: number | '';
      frequency: 'Diário' | 'Semanal' | 'Quinzenal';
    };
  };
  cashRewards: {
    [key: string]: {
      days: number | '';
    };
  };
  scheduleDate: string;
  monthlySchedule: {
    [key: string]: {
      expense: number | '';
      spins: number | '';
      tickets: number | '';
    };
  };
}

export interface MonthlyScheduleData {
  month: string;
  balance: number;
  expense: number | '';
  spins: number | '';
  tickets: number | '';
}

export interface CalculatorOutput {
  scheduledBalance: number;
  currentMonthBalance: number;
  monthlyFarm: number;
  scheduleData: MonthlyScheduleData[];
}
