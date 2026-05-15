import {
  createContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

interface InterviewReport {
  [key: string]: any;
}

interface InterviewContextType {
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  report: InterviewReport | null;
  setReport: Dispatch<SetStateAction<InterviewReport | null>>;
  reports: InterviewReport[];
  setReports: Dispatch<SetStateAction<InterviewReport[]>>;
}

interface InterviewProviderProps {
  children: ReactNode;
}

export const InterviewContext = createContext<InterviewContextType | undefined>(
  undefined,
);

export const InterviewProvider = ({
  children,
}: InterviewProviderProps): React.ReactElement => {
  const [loading, setLoading] = useState<boolean>(false);
  const [report, setReport] = useState<InterviewReport | null>(null);
  const [reports, setReports] = useState<InterviewReport[]>([]);

  return (
    <InterviewContext.Provider
      value={{
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
};
