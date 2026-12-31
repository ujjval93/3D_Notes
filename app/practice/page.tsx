import { Suspense } from "react";
import { Library } from "../library";
export default function Page() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Library practice />
    </Suspense>
  );
}
