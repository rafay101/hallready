import { site } from "@/lib/site";
export default function Contact() {
  return site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <span>our contact email (being set up; it will appear here before launch)</span>;
}
