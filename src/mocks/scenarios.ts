export type MockScenario = 'success' | 'empty' | 'network_failure' | 'booking_conflict';
let activeScenario: MockScenario = 'success';
export const mockScenarios = {
  get current(): MockScenario { return activeScenario; },
  set(scenario: MockScenario): void { activeScenario = scenario; },
  reset(): void { activeScenario = 'success'; },
};
