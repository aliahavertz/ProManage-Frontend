
import { create } from "zustand";

export interface ProjectRequestForm {
  projectName: string;
  description: string;
  department: string;
  projectManager: string;
  startDate: string;
  endDate: string;
  estimatedBudget: string;
  requiredResources: string;
  objectives: string;
  expectedOutcomes: string;
  remarks: string;
}

interface ProjectRequestStore {
  formData: ProjectRequestForm;
  updateField: <K extends keyof ProjectRequestForm>(
    field: K,
    value: ProjectRequestForm[K]
  ) => void;
  resetForm: () => void;
}

const initialFormData: ProjectRequestForm = {
  projectName: "",
  description: "",
  department: "",
  projectManager: "",
  startDate: "",
  endDate: "",
  estimatedBudget: "",
  requiredResources: "",
  objectives: "",
  expectedOutcomes: "",
  remarks: "",
};

export const useProjectRequestStore = create<ProjectRequestStore>((set) => ({
  formData: initialFormData,

  updateField: (field, value) =>
    set((state) => ({
      formData: {
        ...state.formData,
        [field]: value,
      },
    })),

  resetForm: () =>
    set({
      formData: initialFormData,
    }),
}));
