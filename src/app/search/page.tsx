import { redirect } from "next/navigation";

/*
 * There are only three case studies, so an index page here would just restate the home
 * section and give Google a thin duplicate to weigh. Send people to the section instead
 * of letting a guessed /search 404.
 */
export default function SearchIndexPage() {
  redirect("/#search");
}
