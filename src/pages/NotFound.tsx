import { Link } from "react-router-dom";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";

const NotFound = () => (
  <Section>
    <SEO title="Page Not Found" description="The page you're looking for doesn't exist or has been moved." path="/404" />
    <div className="mx-auto max-w-md text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-primary">404</p>
      <h1 className="sr-only">Page not found - A Square Innovations</h1>
      <p className="mt-3 text-3xl font-bold">Signal lost.</p>
      <p className="mt-3 text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
      <Button asChild className="mt-6 cta-glow bg-primary text-primary-foreground hover:bg-primary/90">
        <Link to="/">Return to base</Link>
      </Button>
    </div>
  </Section>
);

export default NotFound;