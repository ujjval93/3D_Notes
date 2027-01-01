import "./style.css";
import { Shell } from "./shell";
export const metadata = {
  title: "Vigyan Darshan · 3D Notes",
  description:
    "Explore bilingual school lessons, interactive science models and chapter quizzes.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
