import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-36">
      <Container className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
          404 &mdash; Page Not Found
        </p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-plum sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-ink-muted">
          You can return to the story, browse the sample support directory, or open the privacy center at your own pace.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary" size="lg">
            <ArrowLeft className="h-4 w-4" />
            <span>Return home</span>
          </Button>
          <Button href="/support" variant="outline" size="lg">
            <span>Find Support</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
