import { getCollection } from "astro:content";

const showDrafts = import.meta.env.MODE !== "production";

/** Return the visible projects, sorted by their "order" field. */
export async function getProjects() {
  const projects = await getCollection(
    "projects",
    ({ data }) => showDrafts || !data.isDraft,
  );
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Categories in the order they appear on the home page. */
export const categoryLabels = { work: "Work", personal: "Personal" };

/** Return the visible projects by category, without the empty categories. */
export async function getProjectGroups() {
  const projects = await getProjects();
  return Object.entries(categoryLabels)
    .map(([category, label]) => ({
      title: `${label} projects`,
      projects: projects.filter(({ data }) => data.category === category),
    }))
    .filter((group) => group.projects.length > 0);
}
