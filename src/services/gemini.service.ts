import { Injectable, inject } from '@angular/core';
import { GoogleGenAI } from '@google/genai';
import { NewRequest } from '../models/request.model';
import { ProjectService } from './project.service';
import { GEMINI_API_KEY } from '../gemini.config';

@Injectable({ providedIn: 'root' })
export class GeminiService {
  private readonly genAI: GoogleGenAI;
  private projectService = inject(ProjectService);

  constructor() {
    if (!GEMINI_API_KEY || GEMINI_API_KEY.startsWith('YOUR_')) {
      throw new Error(`
        !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        !!! GEMINI API KEY IS NOT CONFIGURED                                   !!!
        !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        !!! Please copy 'src/gemini.config.example.ts' to                      !!!
        !!! 'src/gemini.config.ts' and add your Google Gemini API key.         !!!
        !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      `);
    }
    this.genAI = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  }

  async generatePlan(request: NewRequest): Promise<string> {
    const projectName = this.projectService.getProjectName(request.projectId);

    const prompt = `
      You are an expert AI software architect. Your task is to analyze a user request for a software project and create a detailed, step-by-step implementation plan. This plan will be used by another AI agent to write the code.

      **Project Context:** GitHub Repository - \`${projectName}\`

      **User Request Details:**
      - **Type:** ${request.type}
      - **Title:** ${request.title}
      - **Priority:** ${request.priority}
      - **Description & Acceptance Criteria:**
        ${request.description}

      **Instructions:**
      1.  **Analyze the Request:** Thoroughly understand the user's goal, whether it's a new feature or a bug fix within the context of the specified repository.
      2.  **Identify Affected Areas:** Determine which parts of the codebase (e.g., components, services, APIs, database schemas) are likely to be affected.
      3.  **Formulate a Plan:** Create a clear, sequential plan. Break down the work into logical steps.
      4.  **Be Specific:** For each step, specify the file to be created or modified, and describe the necessary code changes (e.g., "In 'invoice.service.ts', add a new method 'exportToExcel(invoices: Invoice[])' that uses a library like 'xlsx' to generate the file.").

      **Output Format:**
      Provide the plan in a clean, readable format. Use markdown for clarity. Start with a high-level summary, then provide the detailed steps.

      **Example Step:**
      - **File:** \`src/app/components/invoices-page/invoices-page.component.ts\`
      - **Action:** Add a new public method \`onExportClick()\` that calls the \`InvoiceService\` to fetch data and trigger the download.

      Generate the implementation plan now.
    `;

    try {
      const response = await this.genAI.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text;
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      throw new Error('Failed to generate a plan from the AI. Please check the console for details.');
    }
  }
}
