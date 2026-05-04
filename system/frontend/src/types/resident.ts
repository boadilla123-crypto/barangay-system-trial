export type Household = {
  id: number;
  household_no: string;
  address: string;
  contact_no: string | null;
};

export type Resident = {
  id: number;
  uuid: string;
  full_name: string;
  first_name: string;
  last_name: string;
  suffix?: string | null;
  birthdate?: string | null;
  gender?: string | null;
  civil_status?: string | null;
  is_voter: boolean;
  profile_image?: string | null;
  occupation?: string | null;
  household: Household | null;
};

export type PaginatedResponse<T> = {
  data: T[];
  links: Record<string, string | null>;
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};
