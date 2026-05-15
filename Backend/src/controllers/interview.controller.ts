import { Request, Response } from "express";
import pdfParse from "pdf-parse";

import {
  generateInterviewReport,
  generateResumePdf,
} from "../services/ai.service";

import interviewReportModel from "../models/interviewReport.model";

type AuthRequest = Request & {
  user?: {
    id: string;
  };
  file?: {
    buffer: Buffer;
  };
};

/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
export async function generateInterViewReportController(
  req: AuthRequest,
  res: Response,
) {
  const { selfDescription, jobDescription } = req.body;

  // Resume is optional - can work with just selfDescription and jobDescription
  let resumeContent = "";

  if (req.file?.buffer) {
    const pdfContent = await pdfParse(req.file.buffer);
    resumeContent = pdfContent.text;
  }

  const interViewReportByAi = await generateInterviewReport({
    resume: resumeContent,
    selfDescription,
    jobDescription,
  });

  const interviewReport = await interviewReportModel.create({
    user: req.user?.id,
    resume: resumeContent,
    selfDescription,
    jobDescription,
    ...interViewReportByAi,
  });

  return res.status(201).json({
    message: "Interview report generated successfully.",
    interviewReport,
  });
}

/**
 * @description Controller to get interview report by interviewId.
 */
export async function getInterviewReportByIdController(
  req: AuthRequest,
  res: Response,
) {
  const { interviewId } = req.params;

  const interviewReport = await interviewReportModel.findOne({
    _id: interviewId,
    user: req.user?.id,
  });

  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found.",
    });
  }

  return res.status(200).json({
    message: "Interview report fetched successfully.",
    interviewReport,
  });
}

/**
 * @description Controller to get all interview reports of logged in user.
 */
export async function getAllInterviewReportsController(
  req: AuthRequest,
  res: Response,
) {
  const interviewReports = await interviewReportModel
    .find({ user: req.user?.id })
    .sort({ createdAt: -1 })
    .select(
      "-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan",
    );

  return res.status(200).json({
    message: "Interview reports fetched successfully.",
    interviewReports,
  });
}

/**
 * @description Controller to generate resume PDF based on interview report.
 */
export async function generateResumePdfController(
  req: AuthRequest,
  res: Response,
) {
  const { interviewReportId } = req.params;

  const interviewReport =
    await interviewReportModel.findById(interviewReportId);

  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found.",
    });
  }

  const { resume, jobDescription, selfDescription } = interviewReport;

  const pdfBuffer = await generateResumePdf({
    resume: resume || "",
    jobDescription,
    selfDescription: selfDescription || "",
  });

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`,
  });

  return res.send(pdfBuffer);
}
