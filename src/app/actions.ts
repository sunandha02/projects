"use server";

import { recoverAccount, type AccountRecoveryInput } from "@/ai/flows/account-recovery";

export async function handleAccountRecovery(data: AccountRecoveryInput) {
  try {
    const result = await recoverAccount(data);
    return result;
  } catch (error) {
    console.error("Account recovery failed:", error);
    return {
      recoverySuccessful: false,
      reason: "An unexpected error occurred. Please try again later.",
    };
  }
}
