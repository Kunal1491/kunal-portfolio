import { cacheLife } from "next/cache";

export async function CopyrightYear() {
  "use cache";
  cacheLife("days");

  return <span>{new Date().getFullYear()}</span>;
}
