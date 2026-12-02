import type { ProjectIdea } from "@/lib/types";
import { Chip } from "./chip";
import { ContourField } from "./contour-field";
import { WaypointStrip } from "./waypoint-strip";

export function RoutePlate({
  idea,
  number,
  code,
  difficulty,
  runKey,
}: {
  idea: ProjectIdea;
  number: number;
  code: string;
  difficulty: string;
  runKey: string;
}) {
  return (
    <article className="route-plate-in rule-top flex flex-col gap-8 border-rule bg-paper-raised px-5 py-6 sm:px-7">
      <div className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="tabular font-display text-sm font-semibold uppercase tracking-widest text-route-deep">
            Route {String(number).padStart(2, "0")} · {code}
          </span>
          <span className="tabular text-xs uppercase tracking-wide text-ink-soft">
            {difficulty}
          </span>
        </div>
        <ContourField
          difficulty={difficulty}
          animated
          className="h-16 w-full"
        />
        <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink-deep sm:text-4xl">
          {idea.title}
        </h2>
        <p className="summary-measure text-base text-ink-soft">{idea.summary}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <section>
          <h3 className="rule-bottom mb-3 pb-2 font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">
            Landmarks
          </h3>
          <ul className="list-inside list-disc space-y-1.5 text-sm text-ink">
            {idea.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="rule-bottom mb-3 pb-2 font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">
            Route notes
          </h3>
          <ul className="list-inside list-disc space-y-1.5 text-sm text-ink">
            {idea.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="flex flex-col gap-3">
        <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-ink-soft">
          Kit list
        </h3>
        <div className="flex flex-wrap gap-2">
          {idea.techStack.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </div>
      </section>

      <section className="rule-top pt-6">
        <WaypointStrip plan={idea.plan} runKey={runKey} />
      </section>
    </article>
  );
}
