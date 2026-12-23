
import { apiRequest } from "./api";

import type { ProjectRequestForm } from "../stores/projectRequestStore";

export interface ProjectRequestResponse {
  id: string;
  reference_number: string;
  project_name: string;
  description: string;
  requesting_department: string;
  project_manager: string;
  start_date: string;
  end_date: string;
  estimated_budget: number;
  required_resources: string;
  objectives: string;
  expected_outcomes: string;
  additional_remarks: string | null;
  status: string;
  created_at: string;
}

export async function submitProjectRequest(
  formData: ProjectRequestForm
): Promise<ProjectRequestResponse> {
  return apiRequest<ProjectRequestResponse>("/project-requests/", {
    method: "POST",
    body: JSON.stringify({
      project_name: formData.projectName,
      description: formData.description,
      requesting_department: formData.department,
      project_manager: formData.projectManager,
      start_date: formData.startDate,
      end_date: formData.endDate,
      estimated_budget: Number(formData.estimatedBudget),
      required_resources: formData.requiredResources,
      objectives: formData.objectives,
      expected_outcomes: formData.expectedOutcomes,
      additional_remarks: formData.remarks || null,
    }),
  });
}
