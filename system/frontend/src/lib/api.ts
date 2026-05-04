import type { PaginatedResponse, Resident } from "../types/resident";

const API_BASE_URL = "http://localhost:8000/api";

export async function fetchResidents(search = ""): Promise<PaginatedResponse<Resident>> {
  const params = new URLSearchParams();
  if (search.trim()) {
    params.set("search", search.trim());
  }

  const response = await fetch(`${API_BASE_URL}/residents?${params.toString()}`, {
    headers: { Accept: "application/json" }
  });

  if (!response.ok) {
    throw new Error("Unable to fetch residents.");
  }

  return response.json();
}

export async function createResident(payload: Record<string, unknown>): Promise<{ data: Resident }> {
  const response = await fetch(`${API_BASE_URL}/residents`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Unable to register resident.");
  }

  return response.json();
}
