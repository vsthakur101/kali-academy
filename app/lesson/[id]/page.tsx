import Link from "next/link";
import { notFound } from "next/navigation";
import { getLesson, allLessons } from "@/lib/content";
import { CommandBlock } from "@/components/CommandBlock";
import { Quiz } from "@/components/Quiz";
import { LessonComplete } from "@/components/LessonComplete";
import { LabNotes } from "@/components/LabNotes";

export function generateStaticParams() {
  return allLessons().map(({ lesson }) => ({ id: lesson.id }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const found = getLesson(id);
  if (!found) notFound();
  const { lesson, phase } = found;

  const ordered = allLessons();
  const idx = ordered.findIndex((x) => x.lesson.id === id);
  const next = idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1].lesson.id : null;

  return (
    <div className="container" style={{ ["--phase-accent" as string]: phase.accent }}>
      <div className="lesson-hero">
        <div className="breadcrumb">
          <Link href="/">Dashboard</Link>
          <span>/</span>
          <Link href={`/phase/${phase.id}`}>Phase {phase.number}</Link>
          <span>/</span>
          <span>{lesson.title}</span>
        </div>
        <h1>{lesson.title}</h1>
        <div style={{ color: "var(--text-faint)", fontSize: "0.85rem", marginBottom: 16 }}>
          {lesson.minutes} min · {lesson.xp} XP
        </div>
        <div className="lesson-objective">
          <b>Objective:</b> {lesson.objective}
        </div>
      </div>

      <div className="block">
        <h2><span className="marker">01</span> Why this matters</h2>
        <p style={{ color: "var(--text-dim)" }}>{lesson.why}</p>
      </div>

      <div className="block">
        <h2><span className="marker">02</span> Core concepts</h2>
        {lesson.concepts.map((c, i) => (
          <div className="concept" key={i}>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </div>
        ))}
      </div>

      <div className="block">
        <h2><span className="marker">03</span> Hands-on steps</h2>
        <ol className="steps">
          {lesson.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </div>

      {lesson.commands.length > 0 && (
        <div className="block">
          <h2><span className="marker">04</span> Commands <span style={{ fontSize: "0.8rem", color: "var(--text-faint)", fontWeight: 400 }}>— click Copy, paste into Kali</span></h2>
          {lesson.commands.map((c, i) => (
            <CommandBlock key={i} command={c} />
          ))}
        </div>
      )}

      {lesson.tools.length > 0 && (
        <div className="block">
          <h2><span className="marker">05</span> Tools used</h2>
          <div className="tag-row">
            {lesson.tools.map((t) => (
              <Link key={t} href={`/tools#${t}`} className="tag">{t}</Link>
            ))}
          </div>
        </div>
      )}

      <div className="block defense">
        <h2><span className="marker">🛡</span> The defensive side</h2>
        <ul>
          {lesson.defense.map((d, i) => (
            <li key={i}>{d}</li>
          ))}
        </ul>
      </div>

      {lesson.practice.length > 0 && (
        <div className="block">
          <h2><span className="marker">06</span> Practice &amp; resources</h2>
          {lesson.practice.map((r, i) => (
            <a key={i} href={r.url} target="_blank" rel="noopener noreferrer" className="res-link">
              <span>{r.title}</span>
              <span className="arrow">↗</span>
            </a>
          ))}
        </div>
      )}

      <div className="block">
        <h2><span className="marker">07</span> Check your understanding</h2>
        <Quiz questions={lesson.quiz} />
      </div>

      <LabNotes lessonId={lesson.id} lessonTitle={lesson.title} />

      <LessonComplete id={lesson.id} xp={lesson.xp} nextId={next} />
    </div>
  );
}
