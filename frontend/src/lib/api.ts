/**
 * LegalMind AI API Client
 * Connects to Python FastAPI backend with fallback to judge demo mode.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export function getAuthToken(): string {
  if (typeof window !== "undefined") {
    return localStorage.getItem("legalmind_token") || "demo_token_judge";
  }
  return "demo_token_judge";
}

export function setAuthToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("legalmind_token", token);
  }
}

async function request(endpoint: string, options: RequestInit = {}) {
  const token = getAuthToken();
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    ...(options.headers || {}),
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP Error ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`API request to ${endpoint} failed:`, error);
    throw error;
  }
}

export const api = {
  // Auth
  register: (data: any) => request("/auth/register", { method: "POST", body: JSON.stringify(data) }),
  login: (data: any) => request("/auth/login", { method: "POST", body: JSON.stringify(data) }),
  getMe: () => request("/auth/me"),

  // Documents
  getDocuments: () => request("/documents"),
  getDocument: (id: number | string) => request(`/documents/${id}`),
  getDocumentContent: (id: number | string) => request(`/documents/${id}/content`),
  deleteDocument: (id: number | string) => request(`/documents/${id}`, { method: "DELETE" }),

  uploadDocument: async (file: File, documentType = "Employment Agreement", jurisdiction = "India") => {
    const token = getAuthToken();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("document_type", documentType);
    formData.append("jurisdiction", jurisdiction);

    const response = await fetch(`${API_BASE_URL}/documents/upload`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || "Upload failed");
    }
    return await response.json();
  },

  // Analysis & Intelligence
  getAnalysis: (id: number | string) => request(`/documents/${id}/analysis`),
  getClauses: (id: number | string) => request(`/documents/${id}/clauses`),
  getFindings: (id: number | string) => request(`/documents/${id}/findings`),
  getObligations: (id: number | string) => request(`/documents/${id}/obligations`),
  updateObligation: (id: number, status: string) =>
    request(`/obligations/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),

  // AI Actions
  chat: (id: number | string, question: string, generalMode = false) =>
    request(`/documents/${id}/chat`, {
      method: "POST",
      body: JSON.stringify({ question, general_mode: generalMode }),
    }),

  exploreScenario: (id: number | string, hypotheticalSituation: string) =>
    request(`/documents/${id}/scenarios`, {
      method: "POST",
      body: JSON.stringify({ hypothetical_situation: hypotheticalSituation }),
    }),

  compareDocuments: (docAId: number, docBId: number) =>
    request("/documents/compare", {
      method: "POST",
      body: JSON.stringify({ document_a_id: docAId, document_b_id: docBId }),
    }),

  generateConsultationBrief: (id: number | string, userFacts?: string) =>
    request(`/documents/${id}/consultation-brief`, {
      method: "POST",
      body: JSON.stringify({ additional_user_facts: userFacts }),
    }),
};
