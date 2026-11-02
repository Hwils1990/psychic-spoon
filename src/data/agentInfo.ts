export interface AgentInfo {
  name: string;
  title: string;
  brokerage: string;
  phone: string;
  phoneRaw: string;
  email: string;
  marketArea: string;
  officeLocation: string;
  tagline: string;
}

/**
 * Single source of truth for Holly Wilsey's professional contact info.
 * Update your phone number or other details here and it updates across all components.
 */
export const AGENT_INFO: AgentInfo = {
  name: 'Holly Wilsey',
  title: 'REALTOR®',
  brokerage: 'The Sweda Group',
  phone: '(440) 830-1990',
  phoneRaw: '4408301990',
  email: 'HollyWilsey@gmail.com',
  marketArea: 'Lorain County & Greater Cleveland, OH',
  officeLocation: 'The Sweda Group • Northeast Ohio',
  tagline: 'Built on trust. Backed by hustle. Rooted in heart.',
};
