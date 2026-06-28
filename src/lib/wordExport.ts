// Builds an editable .docx of the trip plan, entirely client-side.
// `docx` is imported dynamically so it stays out of the initial bundle and
// only loads when the traveller actually downloads their plan.
import type {
  BudgetEstimate,
  ImageAttribution,
  ItineraryDay,
  PointOfInterest,
  TransportOption,
  WeatherInsight,
} from "@/types";

const BROWN = "4B2B20";
const RUST = "B86B4B";
const GREY = "4A433D";

export interface TripDocData {
  title: string;
  datesLabel: string;
  startingCity: string;
  destinationName: string;
  region: string;
  planTypeLabel: string;
  summary: string;
  whyHighlights: string[];
  days: ItineraryDay[];
  hiddenGems: PointOfInterest[];
  topPOIs: PointOfInterest[];
  weather?: WeatherInsight | null;
  transport: TransportOption[];
  budget?: BudgetEstimate | null;
  packing: string[];
  attribution?: ImageAttribution;
  notes: string;
}

export async function downloadTripWord(data: TripDocData): Promise<void> {
  const { AlignmentType, Document, HeadingLevel, Packer, Paragraph, TextRun } = await import("docx");

  const h1 = (text: string) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { after: 80 },
      children: [new TextRun({ text, bold: true, color: BROWN, size: 40 })],
    });
  const h2 = (text: string) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 240, after: 100 },
      children: [new TextRun({ text, bold: true, color: BROWN, size: 28 })],
    });
  const h3 = (text: string) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_3,
      spacing: { before: 140, after: 60 },
      children: [new TextRun({ text, bold: true, color: RUST, size: 24 })],
    });
  const p = (text: string, opts: { italics?: boolean } = {}) =>
    new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text, italics: opts.italics, color: GREY, size: 22 })],
    });
  const labelLine = (label: string, value: string) =>
    new Paragraph({
      spacing: { after: 60 },
      children: [
        new TextRun({ text: `${label}: `, bold: true, color: BROWN, size: 22 }),
        new TextRun({ text: value, color: GREY, size: 22 }),
      ],
    });
  const bullet = (text: string, bold?: string) =>
    new Paragraph({
      bullet: { level: 0 },
      spacing: { after: 40 },
      children: bold
        ? [
            new TextRun({ text: `${bold} `, bold: true, color: BROWN, size: 22 }),
            new TextRun({ text, color: GREY, size: 22 }),
          ]
        : [new TextRun({ text, color: GREY, size: 22 })],
    });

  const children: InstanceType<typeof Paragraph>[] = [];

  children.push(h1(data.title));
  children.push(
    new Paragraph({
      spacing: { after: 200 },
      children: [
        new TextRun({ text: "A Deutschland Kompass AI plan", italics: true, color: RUST, size: 20 }),
      ],
    }),
  );

  children.push(h2("Trip overview"));
  children.push(labelLine("Plan", data.planTypeLabel));
  children.push(labelLine("Travel dates", data.datesLabel));
  children.push(labelLine("Starting city", data.startingCity));
  children.push(labelLine("Destination / route", `${data.destinationName} — ${data.region}`));

  children.push(h2("Trip summary"));
  children.push(p(data.summary));

  if (data.whyHighlights.length) {
    children.push(h2("Why this trip fits you"));
    data.whyHighlights.forEach((w) => children.push(bullet(w)));
  }

  children.push(h2("Day-by-day itinerary"));
  data.days.forEach((d) => {
    children.push(h3(`Day ${d.day} — ${d.title}`));
    children.push(bullet(d.morning, "Morning:"));
    children.push(bullet(d.lunch, "Lunch / break:"));
    children.push(bullet(d.afternoon, "Afternoon:"));
    children.push(bullet(d.evening, "Evening:"));
    children.push(bullet(d.optionalBackup, "Optional:"));
    children.push(bullet(d.rainBackup, "Rain backup:"));
    children.push(bullet(d.travelNotes, "Travel notes:"));
    children.push(p(d.whyThisMatters, { italics: true }));
  });

  if (data.hiddenGems.length) {
    children.push(h2("Hidden gems"));
    data.hiddenGems.forEach((g) => {
      const extra = [g.bestTime ? `Best time: ${g.bestTime}` : "", g.crowdLevel ? `Crowd: ${g.crowdLevel}` : ""]
        .filter(Boolean)
        .join(" · ");
      children.push(bullet(`${g.why}${extra ? ` (${extra})` : ""}`, `${g.name} —`));
    });
  }

  if (data.topPOIs.length) {
    children.push(h2("Must-see places"));
    data.topPOIs.forEach((s) => {
      children.push(bullet(`${s.why}${s.practicalNote ? ` (${s.practicalNote})` : ""}`, `${s.name} —`));
    });
  }

  if (data.weather) {
    children.push(h2("Weather-aware suggestions"));
    children.push(labelLine("Best outdoor window", data.weather.bestOutdoorWindow));
    children.push(labelLine("Rain backup", data.weather.rainBackup));
    if (data.weather.warning) children.push(labelLine("Heads up", data.weather.warning));
  }

  children.push(h2("Rain backup plan"));
  data.days.forEach((d) => children.push(bullet(d.rainBackup, `Day ${d.day}:`)));

  if (data.transport.length) {
    children.push(h2("Transport notes"));
    data.transport.forEach((t) => {
      children.push(
        bullet(
          `${t.summary} ${t.durationLabel}, ${t.changes === 0 ? "direct" : `${t.changes} change(s)`}. ${t.costEstimate}.`,
          `${t.label} —`,
        ),
      );
    });
    children.push(p("Transport values are demo estimates, not live timetable data.", { italics: true }));
  }

  if (data.budget) {
    children.push(h2("Estimated budget"));
    data.budget.lines.forEach((l) =>
      children.push(labelLine(l.label, `${data.budget!.currency}${l.amount}${l.note ? ` (${l.note})` : ""}`)),
    );
    children.push(labelLine("Estimated total", `${data.budget.currency}${data.budget.total}`));
    children.push(p(`Budget-saving tip: ${data.budget.savingTip}`, { italics: true }));
  }

  if (data.packing.length) {
    children.push(h2("Packing tips"));
    data.packing.forEach((item) => children.push(bullet(item)));
  }

  children.push(h2("Personal notes"));
  if (data.notes.trim()) {
    data.notes.split("\n").forEach((line) => children.push(p(line || " ")));
  }
  children.push(p("Add your own notes here:"));
  children.push(p(" "));
  children.push(p(" "));
  children.push(p(" "));

  if (data.attribution) {
    children.push(h3("Image & source attribution"));
    children.push(
      p(
        `Hero image: ${data.attribution.author} · ${data.attribution.license} · ${data.attribution.sourceName} (${data.attribution.sourceLink})`,
        { italics: true },
      ),
    );
  }

  children.push(
    new Paragraph({
      spacing: { before: 240 },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: "Planned with Deutschland Kompass AI — your calm companion for Germany.",
          italics: true,
          color: RUST,
          size: 18,
        }),
      ],
    }),
  );

  const doc = new Document({
    creator: "Deutschland Kompass AI",
    title: data.title,
    sections: [{ properties: {}, children }],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${data.destinationName.replace(/[^\w-]+/g, "-")}-trip-plan.docx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
