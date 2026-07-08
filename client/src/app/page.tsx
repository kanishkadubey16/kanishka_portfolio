import { AnimationWrapper } from "@/components/ui/AnimationWrapper";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/layout/Section";

export default function Home() {
  return (
    <>
      <Section id="hero" className="min-h-screen flex items-center justify-center pt-20">
        <AnimationWrapper animation="slideUp">
          <Heading as="h1" size="2xl" className="text-center mb-6">
            Foundation <span className="text-copper">Ready.</span>
          </Heading>
        </AnimationWrapper>
      </Section>
    </>
  );
}
