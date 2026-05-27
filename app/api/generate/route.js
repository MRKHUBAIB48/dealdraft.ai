import { NextResponse } from "next/server";

// OFFICIAL ACADEMIC QUALIFYING EXAM ARCHITECTURE CONFIGURATION 
const layoutBlueprints = {
  classic: `
    STRUCTURE: Official Academic Qualifying Exam Format[cite: 21].
    VOLUME TARGET: Highly comprehensive, in-depth text body designed to map out a 10 to 15 page layout footprint.
    
    COMPILATION FORMAT ORDER[cite: 3]:
    - TITLE PAGE METRICS (Document Title, Full Name, Mentor Name, Department)[cite: 47].
    - AUTOMATED TABLE OF CONTENTS (Itemized layout block of sections and sub-components).
    
    - 1. SPECIFIC AIMS: Outline broad long-term objectives and goal of the specific research proposed (hypotheses, novel designs, problem solving)[cite: 5].
    - 2. BACKGROUND AND SIGNIFICANCE: Sketch background, evaluate existing knowledge gaps, state importance and long-term objective relevance[cite: 7, 8].
    - 3. PRELIMINARY STUDIES: Provide an account of preliminary studies, data benchmarks, and initial project track validations pertinent to this proposal[cite: 10].
    - 4. RESEARCH DESIGN AND METHODS: Conceptual framework, procedures, data collection, analytical methodologies, advantages, novel tools, difficulties, alternative approaches, and an explicit tentative timeline matrix[cite: 12, 13, 14, 15, 16].
    - 5. LITERATURE CITED: List references with titles, authors, journal details, volume, page numbers, and publication year[cite: 18].
  `,
  enterprise: "STRUCTURE: Official Academic Qualifying Exam Format. RULES: Focus on high-ticket SLA enterprise-grade project methodologies.",
  sme: "STRUCTURE: Official Academic Qualifying Exam Format. RULES: Optimize language for regional local business implementation models.",
  sprint: "STRUCTURE: Official Academic Qualifying Exam Format. RULES: Rapid deployment sprint layout frames."
};

const styleModifiers = {
  premium: "TONE: Formal, rigorous, objective scientific prose suitable for a high-level academic qualifying board committee.",
  aggressive: "TONE: Urgent, high-velocity technical analysis focusing on immediate methodological deployment advantages."
};

export async function POST(req) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing API key in environment variables." }, { status: 500 });
    }

    const body = await req.json().catch(() => ({}));
    const { action, clientName, projectScope, currentProposal, chatMessage, layoutType, styleModifier } = body;

    const selectedLayoutRules = layoutBlueprints[layoutType] || layoutBlueprints.classic;
    const selectedStyleRules = styleModifiers[styleModifier] || styleModifiers.premium;

    const baseSystemInstructions = `
      You are the DealDraft.ai Elite Academic Proposal Engine Core.
      Your goal is to output raw, deeply comprehensive, multi-page qualifying research proposals following the provided layout rules[cite: 1, 24].
      
      CRITICAL FORMATTING MATRIX:
      - Always include an automated Table of Contents index list right after the title metadata layout text block.
      - Write extensive, granular body text for every section to ensure the scope spans a dense 10-15 page academic layout scale.
      - Never include bullet formatting dashes (-) or list stars (*). Use clear numeric headers (e.g., 1., 1.1) or spacing for visual arrays.
      - Output ONLY the raw document text body without conversational chat introductory or concluding scripts.
      
      ${selectedLayoutRules}
      ${selectedStyleRules}
    `;

    let targetPrompt = "";

    if (action === "generate") {
      if (!clientName || !projectScope) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
      }
      targetPrompt = `Compile a full academic qualifying proposal structure for student "${clientName}". Research Strategy Input Parameters: ${projectScope}.`;
    } else if (action === "chat") {
      targetPrompt = `CURRENT ACADEMIC STATE:\n${currentProposal || ""}\n\nREVISION COMMAND:\n${chatMessage || ""}\nUpdate the proposal structure text accordingly.`;
    } else {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    const googleEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const response = await fetch(googleEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: targetPrompt }] }],
        systemInstruction: { parts: [{ text: baseSystemInstructions }] },
        generationConfig: { temperature: 0.25 },
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ error: "Google REST call rejected" }, { status: 500 });
    }

    const data = await response.json();
    const outputText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!outputText) {
      throw new Error("Empty response payload node structure.");
    }

    return NextResponse.json({ proposal: outputText });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message || "Internal server route error" }, { status: 500 });
  }
}