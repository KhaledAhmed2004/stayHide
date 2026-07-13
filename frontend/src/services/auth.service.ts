import { api } from "./api";
import { getDeviceToken } from "@/utils/deviceToken";

export interface LoginResponse {
  success: boolean;
  statusCode?: number;
  message?: string;
  data: {
    accessToken?: string;
    refreshToken?: string;
    twoFactorRequired?: boolean;
    tempToken?: string;
  };
}

export interface Verify2FAResponse {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
  };
}

export interface Generate2FAResponse {
  success: boolean;
  data: {
    qrCode: string;
    setupKey: string;
  };
}

export interface Enable2FAResponse {
  success: boolean;
  data: {
    backupCodes: string[];
  };
}

export interface Disable2FAResponse {
  success: boolean;
  message: string;
}

export const authService = {
  login: async (email: string, password: string): Promise<LoginResponse> => {
    return api.post<LoginResponse>("/v1/auth/login", { 
      email, 
      password, 
      deviceToken: getDeviceToken() 
    });
  },
  socialLogin: async (provider: string, token: string): Promise<LoginResponse> => {
    return api.post<LoginResponse>("/v1/auth/social-login", {
      provider,
      token,
      deviceToken: getDeviceToken()
    });
  },
  restoreAccount: async (email: string, password: string): Promise<LoginResponse> => {
    return api.post<LoginResponse>("/v1/auth/restore-account", {
      email,
      password,
      deviceToken: getDeviceToken()
    });
  },
  verify2FA: async (tempToken: string, otp: string): Promise<Verify2FAResponse> => {
    return api.post<Verify2FAResponse>("/v1/auth/login/verify-2fa", { tempToken, otp });
  },
  generate2FA: async (): Promise<Generate2FAResponse> => {
    return api.post<Generate2FAResponse>("/v1/auth/2fa/generate");
  },
  enable2FA: async (otp: string): Promise<Enable2FAResponse> => {
    return api.post<Enable2FAResponse>("/v1/auth/2fa/enable", { otp });
  },
  disable2FA: async (password: string): Promise<Disable2FAResponse> => {
    return api.post<Disable2FAResponse>("/v1/auth/2fa/disable", { password });
  }
};
