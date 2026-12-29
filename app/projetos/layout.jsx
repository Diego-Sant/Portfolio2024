import { HiddenProjectsProvider } from "@/components/HiddenProjects";

// projetos que tirei pelo Vigia (vigia-portfolio.vercel.app)
const HIDDEN_LIST = "https://vigia-portfolio.vercel.app/api/dono";

export const revalidate = 30;

async function getHidden() {
  try {
    const res = await fetch(HIDDEN_LIST, { signal: AbortSignal.timeout(4000) });
    const { fora } = await res.json();
    return Array.isArray(fora) ? fora : [];
  } catch {
    return [];
  }
}

export default async function ProjectsLayout({ children }) {
  return <HiddenProjectsProvider value={await getHidden()}>{children}</HiddenProjectsProvider>;
}
