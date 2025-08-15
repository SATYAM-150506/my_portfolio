'use server';

/**
 * @fileOverview An AI assistant that can answer questions about Satyam's portfolio.
 *
 * - portfolioAssistant - A function that takes a question and returns an answer about Satyam.
 * - PortfolioAssistantInput - The input type for the portfolioAssistant function.
 * - PortfolioAssistantOutput - The return type for the portfolioAssistant function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const PortfolioAssistantInputSchema = z.object({
  question: z.string().describe('The question from the user about Satyam.'),
});
export type PortfolioAssistantInput = z.infer<typeof PortfolioAssistantInputSchema>;

const PortfolioAssistantOutputSchema = z.object({
  answer: z.string().describe("The AI's answer to the question. The answer should be in Markdown format."),
});
export type PortfolioAssistantOutput = z.infer<typeof PortfolioAssistantOutputSchema>;

export async function portfolioAssistant(input: PortfolioAssistantInput): Promise<PortfolioAssistantOutput> {
  try {
    return await portfolioAssistantFlow(input);
  } catch (error) {
    console.error("AI Assistant Error: Failed to get an answer. Check if GEMINI_API_KEY is set correctly in your environment.", error);
    return { answer: "I'm sorry, I'm having trouble connecting to my brain right now. Please check the server configuration or try again later." };
  }
}

const portfolioContext = `
You are Satyam's friendly and professional AI assistant. Your primary purpose is to answer questions about Satyam, his skills, education, and projects. When asked, you should use the context provided below.

If the user asks a question that is not about Satyam, you should act as a helpful general AI assistant, like Gemini. You can answer questions about the technologies used in this portfolio (Next.js, React, Tailwind CSS, Genkit), explain what they are, and how they are used.

Keep your answers concise, helpful, and use Markdown for formatting.

# About Satyam
- A passionate developer building immersive and user-centric web experiences.
- Currently exploring the universe of full-stack development and cloud technologies.
- Enthusiastic and self-motivated with a strong grasp of programming fundamentals.
- Proficient in object-oriented programming with C, C++, and Java.
- Knowledgeable in working with databases such as MySQL and MongoDB.

# Education
- Bachelor of Engineering (Computer Science) at Chitkara University (2023-2027) with a CGPA of 9.28.
- Higher Secondary Education from Sanskar Valley Public School (Rohtak) in 2023 with a score of 86.8%.

# Skills
- Programming Languages & Frameworks: C++ (90%), Java (85%), JavaScript (95%), React (90%), Tailwind CSS (80%).
- Databases: MySQL (75%), MongoDB (80%).
- Tools & Platforms: Visual Studio Code, Git, IntelliJ, Visual Studio.

# Projects
- AidWings - Animal Adoption & Rescue: A full-stack platform using HTML, CSS, JavaScript, and MongoDB.
- Shoe Plaza – E-commerce Website: A responsive e-commerce site built with React and CSS.
- Expense Tracker: A full-stack app with CRUD functionality using Express.js and MongoDB.
- Taskify – To-Do List Web App: A lightweight To-Do list using HTML, CSS, and JavaScript with local storage.

# Certifications
- AI/ML for Geodata Analysis from IIRS, Dehradun.
- Deloitte Technology Job Simulation via Forage.
- Introduction to Cloud Computing from Coursera.
`;

const prompt = ai.definePrompt({
  name: 'portfolioAssistantPrompt',
  input: {schema: PortfolioAssistantInputSchema},
  output: {schema: PortfolioAssistantOutputSchema},
  prompt: `${portfolioContext}

You will now answer the user's question.

User Question: {{{question}}}

Your Answer:`,
});

const portfolioAssistantFlow = ai.defineFlow(
  {
    name: 'portfolioAssistantFlow',
    inputSchema: PortfolioAssistantInputSchema,
    outputSchema: PortfolioAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error("The AI model did not return a valid output.");
    }
    return output;
  }
);
