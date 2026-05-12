const express = require("express");
const router = express.Router();

const { generateResponse } = require("../services/ollamaService");

router.post("/", async (req, res) => {
  try {
    const { transcript } = req.body;

    if (!transcript || transcript.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Transcript is required",
      });
    }

    const prompt = `
You are assisting psychology interns at DeepThought.

Your task is to analyze supervisor feedback for DT Fellows.

IMPORTANT SCORING RULES:

- A score of 6 means strong execution of assigned tasks.
- A score of 7 means independent problem identification and systems thinking.
- Do NOT confuse helpfulness with systems building.
- Do NOT over-score people who absorb tasks personally.
- A Fellow who personally handles everything but builds no lasting systems should score around 5-6.
- A Fellow who identifies operational patterns, builds trackers, creates processes, or improves systems may score 7+.

Supervisor biases to consider:
- Presence bias
- Helpfulness bias
- Recency bias
- Halo effect

KPI DEFINITIONS:

- Lead Generation = finding new customers
- Lead Conversion = converting leads into customers
- Upselling = increasing existing customer orders
- Cross-selling = selling additional products
- NPS = customer satisfaction
- PAT = profitability or cost reduction
- TAT = turnaround time or speed improvement
- Quality = rejection reduction, fewer defects, complaint handling

IMPORTANT KPI RULES:

- Shipment delays, dispatch speed, turnaround improvements → TAT
- Rejection reduction, defect tracking, complaint reduction → Quality
- Cost savings, waste reduction → PAT
- Customer satisfaction improvement → NPS

Do NOT guess KPIs.
Only include KPIs directly supported by transcript evidence.

Return ONLY valid JSON.

DO NOT:
- leave quote fields empty
- leave evidence fields empty
- use KPI descriptions as KPI names
- hallucinate unsupported claims

Valid KPI names are ONLY:
- Lead Generation
- Lead Conversion
- Upselling
- Cross-selling
- NPS
- PAT
- TAT
- Quality

Use this exact structure:

{
  "score": {
    "value": number,
    "label": string,
    "justification": string
  },
  "evidence": [
    {
      "quote": string,
      "signal": "positive" | "negative" | "neutral",
      "dimension": string,
      "interpretation": string
    }
  ],
  "kpiMapping": [
    {
      "kpi": string,
      "evidence": string,
      "type": "system" | "personal"
    }
  ],
  "gaps": [
    {
      "dimension": string,
      "detail": string
    }
  ],
  "followUpQuestions": [
    {
      "question": string,
      "targetGap": string,
      "lookingFor": string
    }
  ]
}

Only include meaningful gaps.
Do NOT include empty gaps.
Do NOT include dimensions with blank detail fields.

Generate 3-5 follow-up questions.

Questions should help the psychology intern validate:
- systems building
- change management
- independent initiative
- KPI ownership
- execution reliability

Focus on:
- Systems Building
- Change Management
- KPI Impact
- Problem Identification
- Execution Ownership

Scoring Labels:
1 = Not Interested
2 = Lacks Discipline
3 = Motivated but Directionless
4 = Careless and Inconsistent
5 = Consistent Performer
6 = Reliable and Productive
7 = Problem Identifier
8 = Problem Solver
9 = Innovative and Experimental
10 = Exceptional Performer

Transcript:
${transcript}
`;

    const result = await generateResponse(prompt);

    res.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Analysis failed",
    });
  }
});

module.exports = router;