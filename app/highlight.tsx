import { useText } from "./shell";
import "./highlight.css";
export function Highlight({
  children,
  definition = false,
  label,
}: {
  children: React.ReactNode;
  definition?: boolean;
  label?: string;
}) {
  const t = useText();
  return (
    <div className={definition ? "snDefinition" : "snAnswer"}>
      <strong>
        {label ??
          (definition ? t("Definition", "परिभाषा") : t("Answer", "उत्तर"))}
      </strong>
      {children}
    </div>
  );
}
