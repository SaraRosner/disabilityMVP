
const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
export async function createCase(): Promise<string> {
  const res = await fetch(`${API_URL}/cases`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ locale: 'he-IL' }) });
  if (!res.ok) throw new Error('Failed to create case');
  const data = await res.json(); return data.id as string;
}
export async function getCase(caseId: string) {
  const res = await fetch(`${API_URL}/cases/${caseId}`); if (!res.ok) throw new Error('Case not found'); return res.json();
}
export async function submitIntake(caseId: string, payload: any) {
  const res = await fetch(`${API_URL}/cases/${caseId}/intake`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!res.ok) throw new Error('Failed to submit intake'); return res.json();
}
export async function uploadDoc(caseId: string, file: File) {
  const fd = new FormData(); fd.append('file', file);
  const res = await fetch(`${API_URL}/cases/${caseId}/documents`, { method: 'POST', body: fd });
  if (!res.ok) throw new Error('Upload failed'); return res.json();
}
export async function listDocs(caseId: string) {
  const res = await fetch(`${API_URL}/cases/${caseId}/documents`); if (!res.ok) throw new Error('Failed to list docs'); return res.json();
}
export async function generateLetter(caseId: string, payload: any) {
  const res = await fetch(`${API_URL}/cases/${caseId}/physician-letter`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!res.ok) throw new Error('Failed letter generation'); return res.json();
}
export async function simulateCommittee(caseId: string) {
  const res = await fetch(`${API_URL}/cases/${caseId}/committee/simulate`, { method: 'POST' }); if (!res.ok) throw new Error('Failed simulation'); return res.json();
}
export async function exportCase(caseId: string) {
  const res = await fetch(`${API_URL}/cases/${caseId}/export`, { method: 'POST' }); if (!res.ok) throw new Error('Failed export'); return res.json();
}
