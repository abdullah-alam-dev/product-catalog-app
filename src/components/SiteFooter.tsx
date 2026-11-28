import { GitHubIcon } from "@/components/ui/Icons";
import { SITE } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <p>
          Built by{" "}
          <a href={SITE.authorUrl} target="_blank" rel="noreferrer">
            Abdullah Alam
          </a>{" "}
          for the Saylani Mass IT Training (SMIT) program.
        </p>
        <p className="site-footer-meta">
          Next.js · TypeScript · Formik + Yup · Framer Motion
          <a className="footer-source" href={SITE.repoUrl} target="_blank" rel="noreferrer">
            <GitHubIcon size={16} />
            Source
          </a>
        </p>
      </div>
    </footer>
  );
}
