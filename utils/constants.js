export const STOCK_MIN = 0;
export const STOCK_MAX = 200;
export const PUMP_MIN = 0;
export const PUMP_MAX = 100;

export const FIRST_NAMES = [
  'Liam', 'Olivia', 'Noah', 'Emma', 'Elijah', 'Ava', 'Mason', 'Sophia',
  'James', 'Isabella', 'Lucas', 'Mia', 'Henry', 'Charlotte', 'Ethan', 'Amelia',
  'Leo', 'Harper', 'Jack', 'Evelyn', 'Benjamin', 'Abigail', 'Daniel', 'Ella',
];

export const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'White', 'Hall',
];

export const MAX_NAME_COMBINATIONS = FIRST_NAMES.length * LAST_NAMES.length;

export const INITIAL_STOCKS = [
  { id: 'stk-1', symbol: 'AAPL', value: 120, change: 0 },
  { id: 'stk-2', symbol: 'MSFT', value: 95, change: 0 },
  { id: 'stk-3', symbol: 'TSLA', value: 150, change: 0 },
  { id: 'stk-4', symbol: 'AMZN', value: 80, change: 0 },
  { id: 'stk-5', symbol: 'NVDA', value: 175, change: 0 },
  { id: 'stk-6', symbol: 'META', value: 110, change: 0 },
];

export const INITIAL_PUMPS = [
  { id: 'pump-1', name: 'Pump A', value: 20, direction: 1, total: 0, active: true, alert: false },
  { id: 'pump-2', name: 'Pump B', value: 55, direction: 1, total: 0, active: true, alert: false },
  { id: 'pump-3', name: 'Pump C', value: 90, direction: -1, total: 0, active: true, alert: false },
  { id: 'pump-4', name: 'Pump D', value: 35, direction: 1, total: 0, active: true, alert: false },
];

export const SCREENS = {
  DASHBOARD: 'dashboard',
  STOCKS: 'stocks',
  NAMES: 'names',
  OIL: 'oil',
};
