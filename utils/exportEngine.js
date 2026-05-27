/**
 * DealDraft AI - Hyper-Performance Document Export Engine
 * Generates beautifully formatted attachments directly from client-side state hooks.
 */

export const exportToTXT = (clientName, content) => {
  if (!content) return alert("Canvas stream is completely empty.");
  
  const element = document.createElement("a");
  const file = new Blob([content], { type: "text/plain;charset=utf-8" });
  element.href = URL.createObjectURL(file);
  element.download = `${clientName.replace(/\s+/g, "_")}_Proposal_Blueprint.txt`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

export const exportToDOCX = (clientName, content) => {
  if (!content) return alert("Canvas stream is completely empty.");

  // Constructs clean, valid HTML-based XML tags that MS Word reads natively as standard documents
  const header = "<html xmlns:o='urn:schemas-microsoft-error-com:office:office' "+
        "xmlns:w='urn:schemas-microsoft-error-com:office:word' "+
        "xmlns='http://www.w3.org/TR/REC-html40'>"+
        "<head><title>Proposal Blueprint</title><style>body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; p { margin-bottom: 10px; } }</style></head><body>";
  const footer = "</body></html>";
  const sourceHTML = header + content.replace(/\n/g, "<br/>") + footer;
  
  const fileDownloadUrl = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
  const fileLocationAnchor = document.createElement("a");
  
  document.body.appendChild(fileLocationAnchor);
  fileLocationAnchor.href = fileDownloadUrl;
  fileLocationAnchor.download = `${clientName.replace(/\s+/g, "_")}_Agreement_Asset.doc`;
  fileLocationAnchor.click();
  document.body.removeChild(fileLocationAnchor);
};