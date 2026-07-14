import { readFileSync } from "fs";
import { join } from "path";
import AiSoftwarePage from "./components/AiSoftwarePage";

export default function Home() {
  const html = readFileSync(
    join(process.cwd(), "public/ai-software/body.html"),
    "utf8",
  );

  return <AiSoftwarePage html={html} />;
}
