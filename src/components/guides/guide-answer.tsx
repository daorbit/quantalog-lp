export function GuideAnswer({ answer }: { answer: string }) {
  return (
    <section aria-labelledby="guide-answer-label" className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <div className="border-y border-border py-8 sm:py-10">
        <p id="guide-answer-label" className="text-[15px] font-semibold text-accent">
          The short answer
        </p>
        <p id="guide-answer" className="mt-3 max-w-4xl text-pretty text-[17px] leading-relaxed text-fg sm:text-[19px]">
          {answer}
        </p>
      </div>
    </section>
  );
}
