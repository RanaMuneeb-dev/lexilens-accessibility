import type { AdaptedDocument } from '../types/lexilens';

export function documentToMarkdown(doc: AdaptedDocument): string {
  const lines: string[] = [];

  lines.push(`# ${doc.title}`);
  lines.push('');
  lines.push('## 3-Bullet TL;DR');
  doc.tldrBullets.forEach((bullet, idx) => {
    lines.push(`${idx + 1}. ${bullet}`);
  });
  lines.push('');

  if (doc.toneAnalysis) {
    lines.push('## Tone & Action Items');
    lines.push(`- **Tone:** ${doc.toneAnalysis.tone}`);
    lines.push(`- **Urgency / Deadline:** ${doc.toneAnalysis.urgency}`);
    if (doc.toneAnalysis.actionItems.length > 0) {
      lines.push('- **Action Checklist:**');
      doc.toneAnalysis.actionItems.forEach((item) => {
        lines.push(`  - [ ] ${item}`);
      });
    }
    lines.push('');
  }

  lines.push('## Adapted Micro-Chunks');
  doc.microChunks.forEach((chunk) => {
    lines.push(`### ${chunk.heading}`);
    lines.push(chunk.plainText);
    lines.push('');
    lines.push(`> **Literal Meaning:** ${chunk.literalMeaning}`);
    if (chunk.keyTerm) {
      lines.push(`> **Key Term — ${chunk.keyTerm.term}:** ${chunk.keyTerm.definition}`);
    }
    lines.push('');
  });

  if (doc.comprehensionCheck.length > 0) {
    lines.push('## Low-Pressure Self-Check');
    doc.comprehensionCheck.forEach((item, idx) => {
      lines.push(`${idx + 1}. **${item.question}**`);
      lines.push(`   - *Hint:* ${item.hint}`);
      lines.push(`   - *Answer:* ${item.answer}`);
    });
    lines.push('');
  }

  return lines.join('\n');
}
