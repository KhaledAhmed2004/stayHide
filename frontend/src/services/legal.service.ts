import { api } from "./api";
import type { LegalPage } from "@/types";

export interface CreateLegalPageDto {
  title: string;
  content: string;
  slug?: string;
  status?: string;
}

export interface UpdateLegalPageDto {
  title?: string;
  content?: string;
  slug?: string;
  status?: string;
}

export interface LegalPageResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: LegalPage;
}

export interface LegalPagesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: LegalPage[];
}

export const legalService = {
  listLegalPages: async (): Promise<LegalPagesResponse> => {
    return api.get<LegalPagesResponse>("/v1/legal");
  },
  
  getLegalPage: async (slug: string): Promise<LegalPageResponse> => {
    return api.get<LegalPageResponse>(`/v1/legal/${slug}`);
  },

  createLegalPage: async (data: CreateLegalPageDto): Promise<LegalPageResponse> => {
    return api.post<LegalPageResponse>("/v1/legal", data as any);
  },

  updateLegalPage: async (slug: string, data: UpdateLegalPageDto): Promise<LegalPageResponse> => {
    return api.patch<LegalPageResponse>(`/v1/legal/${slug}`, data as any);
  },

  deleteLegalPage: async (slug: string): Promise<void> => {
    return api.delete<void>(`/v1/legal/${slug}`);
  },

  listTrashLegalPages: async (): Promise<LegalPagesResponse> => {
    return api.get<LegalPagesResponse>("/v1/legal/trash/list");
  },

  restoreLegalPage: async (slug: string): Promise<void> => {
    return api.patch<void>(`/v1/legal/${slug}/restore`);
  },

  hardDeleteLegalPage: async (slug: string): Promise<void> => {
    return api.delete<void>(`/v1/legal/${slug}/hard`);
  },
};
