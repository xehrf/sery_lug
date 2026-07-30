import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-moss-dark pb-28 pt-6 text-center text-xs text-cream/50 md:pb-6">
      <p>
        © {new Date().getFullYear()} {site.footer.text} · {site.coords.lat},{" "}
        {site.coords.lon}
      </p>
    </footer>
  );
}
