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
