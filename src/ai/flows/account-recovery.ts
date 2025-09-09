'use server';

/**
 * @fileOverview Account recovery AI agent.
 *
 * - recoverAccount - A function that handles the account recovery process.
 * - AccountRecoveryInput - The input type for the recoverAccount function.
 * - AccountRecoveryOutput - The return type for the recoverAccount function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AccountRecoveryInputSchema = z.object({
  username: z.string().describe('The username of the account to recover.'),
  question1: z.string().describe('The first security question.'),
  answer1: z.string().describe('The answer to the first security question.'),
  question2: z.string().describe('The second security question.'),
  answer2: z.string().describe('The answer to the second security question.'),
  question3: z.string().describe('The third security question.'),
  answer3: z.string().describe('The answer to the third security question.'),
});
export type AccountRecoveryInput = z.infer<typeof AccountRecoveryInputSchema>;

const AccountRecoveryOutputSchema = z.object({
  recoverySuccessful: z.boolean().describe('Whether the account recovery was successful.'),
  reason: z.string().describe('The reason for the success or failure of the account recovery.'),
});
export type AccountRecoveryOutput = z.infer<typeof AccountRecoveryOutputSchema>;

export async function recoverAccount(input: AccountRecoveryInput): Promise<AccountRecoveryOutput> {
  return recoverAccountFlow(input);
}

const prompt = ai.definePrompt({
  name: 'accountRecoveryPrompt',
  input: {schema: AccountRecoveryInputSchema},
  output: {schema: AccountRecoveryOutputSchema},
  prompt: `You are an AI assistant specializing in account recovery.

  A user is attempting to recover their account by answering security questions.
  Your task is to determine whether the user's answers are correct based on your understanding of common knowledge and reasoning.

  Here's the information provided by the user:
  - Username: {{{username}}}
  - Question 1: {{{question1}}}
  - Answer 1: {{{answer1}}}
  - Question 2: {{{question2}}}
  - Answer 2: {{{answer2}}}
  - Question 3: {{{question3}}}
  - Answer 3: {{{answer3}}}

  Evaluate whether the answers are likely to be correct. Consider potential variations in phrasing and common knowledge.

  Based on your evaluation, determine whether the account recovery should be successful.

  If the answers are correct set recoverySuccessful to true, otherwise set it to false and provide a reason.

  Return your decision in JSON format.
  `,
});

const recoverAccountFlow = ai.defineFlow(
  {
    name: 'recoverAccountFlow',
    inputSchema: AccountRecoveryInputSchema,
    outputSchema: AccountRecoveryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
