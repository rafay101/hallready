// Builds an editable Word (.docx) copy of the pack in the browser.
import type { Section } from "./pack";

export async function packToDocx(sections: Section[], venueName: string): Promise<Blob> {
  const d = await import("docx");
  const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle, PageBreak } = d;
  const children: (InstanceType<typeof Paragraph> | InstanceType<typeof Table>)[] = [];
  const cell = (t: string, bold = false) =>
    new TableCell({ children: [new Paragraph({ children: [new TextRun({ text: t, bold })] })], width: { size: 50, type: WidthType.PERCENTAGE } });
  const box = (lines: InstanceType<typeof Paragraph>[]) =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [new TableRow({ children: [new TableCell({ children: lines, borders: { top: { style: BorderStyle.DASHED, size: 6, color: "999999" }, bottom: { style: BorderStyle.DASHED, size: 6, color: "999999" }, left: { style: BorderStyle.DASHED, size: 6, color: "999999" }, right: { style: BorderStyle.DASHED, size: 6, color: "999999" } } })] })],
    });

  sections.forEach((s, i) => {
    if (i > 0) children.push(new Paragraph({ children: [new PageBreak()] }));
    children.push(new Paragraph({ children: [new TextRun({ text: s.part.toUpperCase(), color: "FF5B2E", bold: true, size: 18 })] }));
    children.push(new Paragraph({ text: s.title, heading: HeadingLevel.HEADING_1 }));
    if (s.intro) children.push(new Paragraph({ children: [new TextRun({ text: s.intro, italics: true })] }));
    for (const b of s.blocks) {
      switch (b.kind) {
        case "p":
          children.push(new Paragraph({ text: b.text, spacing: { after: 120 } }));
          break;
        case "note":
          children.push(new Paragraph({ children: [new TextRun({ text: b.text, italics: true, color: "555555" })], spacing: { after: 120 } }));
          break;
        case "ul":
          b.items.forEach((x) => children.push(new Paragraph({ text: x, bullet: { level: 0 } })));
          break;
        case "ol":
          b.items.forEach((x, n) => children.push(new Paragraph({ text: `${n + 1}. ${x}`, spacing: { after: 80 } })));
          break;
        case "table": {
          const hasHead = b.head.some((h) => h);
          const rows = [
            ...(hasHead ? [new TableRow({ tableHeader: true, children: b.head.map((h) => cell(h, true)) })] : []),
            ...b.rows.map((r) => new TableRow({ children: r.map((c) => cell(c)) })),
            ...Array.from({ length: b.blankRows ?? 0 }, () => new TableRow({ children: b.head.map(() => cell(" ")) })),
          ];
          children.push(new Table({ rows, width: { size: 100, type: WidthType.PERCENTAGE } }));
          children.push(new Paragraph({ text: "" }));
          break;
        }
        case "cards":
          b.cards.forEach((c) => {
            children.push(box([new Paragraph({ children: [new TextRun({ text: c.tag.toUpperCase(), color: "FF5B2E", bold: true, size: 16 })] }), new Paragraph({ children: [new TextRun({ text: c.title, bold: true, size: 26 })] }), ...c.lines.map((l) => new Paragraph({ text: l, bullet: { level: 0 } }))]));
            children.push(new Paragraph({ text: "" }));
          });
          break;
        case "plan":
          children.push(box(Array.from({ length: 22 }, () => new Paragraph({ text: "" }))));
          children.push(new Paragraph({ children: [new TextRun({ text: "Key", bold: true })] }));
          b.legend.forEach((l) => children.push(new Paragraph({ text: l, bullet: { level: 0 } })));
          break;
      }
    }
  });

  const doc = new Document({
    creator: "HallReady",
    title: `${venueName || "Venue"} public protection procedures`,
    styles: { default: { document: { run: { font: "Arial", size: 22 } } } },
    sections: [{ children }],
  });
  return Packer.toBlob(doc);
}
