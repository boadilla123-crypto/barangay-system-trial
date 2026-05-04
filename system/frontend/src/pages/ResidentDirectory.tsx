import { FormEvent, useMemo, useState } from "react";
import { createResident, fetchResidents } from "../lib/api";
import type { Resident } from "../types/resident";

type ResidentForm = {
  household_id: string;
  first_name: string;
  last_name: string;
  suffix: string;
  birthdate: string;
  gender: string;
  civil_status: string;
  is_voter: boolean;
  profile_image: string;
  occupation: string;
};

const defaultForm: ResidentForm = {
  household_id: "",
  first_name: "",
  last_name: "",
  suffix: "",
  birthdate: "",
  gender: "",
  civil_status: "",
  is_voter: false,
  profile_image: "",
  occupation: ""
};

export function ResidentDirectory() {
  const [query, setQuery] = useState("");
  const [searchText, setSearchText] = useState("");
  const [residents, setResidents] = useState<Resident[]>([]);
  const [loading, setLoading] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [selectedResident, setSelectedResident] = useState<Resident | null>(null);
  const [form, setForm] = useState<ResidentForm>(defaultForm);

  async function loadResidents(search = "") {
    setLoading(true);
    try {
      const data = await fetchResidents(search);
      setResidents(data.data);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(event: FormEvent) {
    event.preventDefault();
    setSearchText(query);
    await loadResidents(query);
  }

  async function handleCreateResident(event: FormEvent) {
    event.preventDefault();
    await createResident({
      ...form,
      household_id: Number(form.household_id),
      suffix: form.suffix || null,
      birthdate: form.birthdate || null,
      gender: form.gender || null,
      civil_status: form.civil_status || null,
      profile_image: form.profile_image || null,
      occupation: form.occupation || null
    });
    setRegisterOpen(false);
    setForm(defaultForm);
    await loadResidents(searchText);
  }

  const filteredCount = useMemo(() => residents.length, [residents]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">Resident Directory</h2>
            <p className="text-sm text-slate-500">Search and manage barangay residents.</p>
          </div>
          <button
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
            onClick={() => setRegisterOpen(true)}
          >
            Register Resident
          </button>
        </div>

        <form onSubmit={handleSearch} className="mt-4 flex gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, UUID, or occupation..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
          <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Search
          </button>
        </form>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="mb-4 text-sm text-slate-500">Results: {filteredCount}</div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-500">
                <th className="pb-3">Name</th>
                <th className="pb-3">Household</th>
                <th className="pb-3">Occupation</th>
                <th className="pb-3">Voter</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {residents.map((resident) => (
                <tr key={resident.id} className="border-b border-slate-100">
                  <td className="py-3 font-medium text-slate-700">{resident.full_name}</td>
                  <td className="py-3 text-slate-600">{resident.household?.household_no ?? "-"}</td>
                  <td className="py-3 text-slate-600">{resident.occupation ?? "-"}</td>
                  <td className="py-3 text-slate-600">{resident.is_voter ? "Yes" : "No"}</td>
                  <td className="py-3">
                    <button
                      className="rounded-md bg-slate-100 px-3 py-1 text-slate-700 hover:bg-slate-200"
                      onClick={() => setSelectedResident(resident)}
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && residents.length === 0 && (
                <tr>
                  <td className="py-4 text-slate-500" colSpan={5}>
                    No residents found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedResident && (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center gap-4">
            <img
              src={selectedResident.profile_image ?? "https://via.placeholder.com/96"}
              className="h-24 w-24 rounded-full object-cover ring-2 ring-brand-100"
            />
            <div>
              <h3 className="text-xl font-semibold text-slate-800">{selectedResident.full_name}</h3>
              <p className="text-sm text-slate-500">{selectedResident.occupation ?? "No occupation listed"}</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
            <p>UUID: {selectedResident.uuid}</p>
            <p>Birthdate: {selectedResident.birthdate ?? "-"}</p>
            <p>Gender: {selectedResident.gender ?? "-"}</p>
            <p>Civil Status: {selectedResident.civil_status ?? "-"}</p>
            <p>Voter: {selectedResident.is_voter ? "Yes" : "No"}</p>
            <p>Household Address: {selectedResident.household?.address ?? "-"}</p>
          </div>
        </div>
      )}

      {registerOpen && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-slate-900/40 p-4">
          <form
            onSubmit={handleCreateResident}
            className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lg"
          >
            <h3 className="text-lg font-semibold text-slate-800">Register Resident</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Household ID" value={form.household_id} onChange={(e) => setForm({ ...form, household_id: e.target.value })} required />
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="First name" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} required />
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Last name" value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} required />
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Suffix" value={form.suffix} onChange={(e) => setForm({ ...form, suffix: e.target.value })} />
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Birthdate" type="date" value={form.birthdate} onChange={(e) => setForm({ ...form, birthdate: e.target.value })} />
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Gender" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} />
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Civil status" value={form.civil_status} onChange={(e) => setForm({ ...form, civil_status: e.target.value })} />
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Occupation" value={form.occupation} onChange={(e) => setForm({ ...form, occupation: e.target.value })} />
              <input className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2" placeholder="Profile image URL" value={form.profile_image} onChange={(e) => setForm({ ...form, profile_image: e.target.value })} />
            </div>
            <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" checked={form.is_voter} onChange={(e) => setForm({ ...form, is_voter: e.target.checked })} />
              Registered voter
            </label>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" className="rounded-lg border border-slate-300 px-4 py-2 text-sm" onClick={() => setRegisterOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white">
                Save Resident
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
