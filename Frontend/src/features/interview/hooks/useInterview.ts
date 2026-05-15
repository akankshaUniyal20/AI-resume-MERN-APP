import {
  getAllInterviewReports,
  generateInterviewReport,
  getInterviewReportById,
  generateResumePdf,
} from "../services/interview.api";

import { useContext, useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";

interface Question {
  question: string;
  intention: string;
  answer: string;
}

interface PreparationDay {
  day: number;
  focus: string;
  tasks: string[];
}

interface SkillGap {
  skill: string;
  severity: string;
}

export interface InterviewReport {
  _id: string;
  title?: string;
  createdAt?: string;
  technicalQuestions: Question[];
  behavioralQuestions: Question[];
  preparationPlan: PreparationDay[];
  matchScore: number;
  skillGaps: SkillGap[];
}

interface GenerateReportParams {
  jobDescription: string;
  selfDescription: string;
  resumeFile: File | null;
}

interface InterviewContextType {
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  report: InterviewReport | null;
  setReport: React.Dispatch<React.SetStateAction<InterviewReport | null>>;
  reports: InterviewReport[];
  setReports: React.Dispatch<React.SetStateAction<InterviewReport[]>>;
}

interface GenerateInterviewResponse {
  interviewReport: InterviewReport;
}

interface GetReportsResponse {
  interviewReports: InterviewReport[];
}

export const useInterview = () => {
  const context = useContext(InterviewContext) as
    | InterviewContextType
    | undefined;

  const { interviewId } = useParams<{
    interviewId: string;
  }>();

  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const { loading, setLoading, report, setReport, reports, setReports } =
    context;

  const generateReport = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }: GenerateReportParams): Promise<InterviewReport | null> => {
    if (!resumeFile) {
      console.error("Resume file is required");
      return null;
    }

    setLoading(true);

    let response: GenerateInterviewResponse | null = null;

    try {
      response = await generateInterviewReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });

      if (response) {
        setReport(response.interviewReport);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }

    return response?.interviewReport || null;
  };

  const getReportById = async (
    interviewId: string,
  ): Promise<InterviewReport | null> => {
    setLoading(true);

    let response: GenerateInterviewResponse | null = null;

    try {
      response = await getInterviewReportById(interviewId);

      if (response) {
        setReport(response.interviewReport);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }

    return response?.interviewReport || null;
  };

  const getReports = async (): Promise<InterviewReport[]> => {
    setLoading(true);

    let response: GetReportsResponse | null = null;

    try {
      response = await getAllInterviewReports();

      if (response) {
        setReports(response.interviewReports);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }

    return response?.interviewReports || [];
  };

  const getResumePdf = async (interviewReportId: string): Promise<void> => {
    setLoading(true);

    try {
      const response = await generateResumePdf({
        interviewReportId,
      });

      const url = window.URL.createObjectURL(
        new Blob([response], {
          type: "application/pdf",
        }),
      );

      const link = document.createElement("a");

      link.href = url;

      link.setAttribute("download", `resume_${interviewReportId}.pdf`);

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    } else {
      getReports();
    }
  }, [interviewId]);

  return {
    loading,
    report,
    reports,
    generateReport,
    getReportById,
    getReports,
    getResumePdf,
  };
};
