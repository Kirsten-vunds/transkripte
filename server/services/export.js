import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';

/**
 * Export transcript and summary as plain text
 */
export async function exportToTxt(transcript, summary) {
  let content = '='.repeat(80) + '\n';
  content += 'VIDEO TRANSKRIPTION UND ZUSAMMENFASSUNG\n';
  content += '='.repeat(80) + '\n\n';

  if (summary) {
    content += 'ZUSAMMENFASSUNG\n';
    content += '-'.repeat(80) + '\n';
    content += summary + '\n\n';
  }

  content += 'VOLLSTÄNDIGES TRANSKRIPT\n';
  content += '-'.repeat(80) + '\n';
  content += transcript + '\n\n';

  content += '='.repeat(80) + '\n';
  content += `Erstellt am: ${new Date().toLocaleString('de-DE')}\n`;
  content += 'Generiert mit Video2Summary\n';

  return content;
}

/**
 * Export transcript and summary as Markdown
 */
export async function exportToMarkdown(transcript, summary) {
  let content = '# Video Transkription und Zusammenfassung\n\n';
  content += `*Erstellt am: ${new Date().toLocaleString('de-DE')}*\n\n`;
  content += '---\n\n';

  if (summary) {
    content += '## Zusammenfassung\n\n';
    content += summary + '\n\n';
    content += '---\n\n';
  }

  content += '## Vollständiges Transkript\n\n';
  content += transcript + '\n\n';

  content += '---\n\n';
  content += '*Generiert mit Video2Summary*\n';

  return content;
}

/**
 * Export transcript and summary as DOCX
 */
export async function exportToDocx(transcript, summary) {
  const children = [];

  // Title
  children.push(
    new Paragraph({
      text: 'Video Transkription und Zusammenfassung',
      heading: HeadingLevel.HEADING_1
    })
  );

  // Date
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: `Erstellt am: ${new Date().toLocaleString('de-DE')}`,
          italics: true
        })
      ]
    })
  );

  children.push(new Paragraph({ text: '' })); // Empty line

  // Summary section
  if (summary) {
    children.push(
      new Paragraph({
        text: 'Zusammenfassung',
        heading: HeadingLevel.HEADING_2
      })
    );

    const summaryParagraphs = summary.split('\n').filter(line => line.trim());
    summaryParagraphs.forEach(para => {
      children.push(new Paragraph({ text: para }));
    });

    children.push(new Paragraph({ text: '' })); // Empty line
  }

  // Transcript section
  children.push(
    new Paragraph({
      text: 'Vollständiges Transkript',
      heading: HeadingLevel.HEADING_2
    })
  );

  const transcriptParagraphs = transcript.split('\n').filter(line => line.trim());
  transcriptParagraphs.forEach(para => {
    children.push(new Paragraph({ text: para }));
  });

  // Footer
  children.push(new Paragraph({ text: '' })); // Empty line
  children.push(
    new Paragraph({
      children: [
        new TextRun({
          text: 'Generiert mit Video2Summary',
          italics: true
        })
      ]
    })
  );

  const doc = new Document({
    sections: [{
      children
    }]
  });

  return await Packer.toBuffer(doc);
}
