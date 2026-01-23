import { Suspense } from "react";
import Step3Client from "./Step3Client";

export default function Page() {
  return (
    <Suspense fallback={<div style={{ padding: 20 }}>Carregando relatório…</div>}>
      <Step3Client />
    </Suspense>
  );
}
