import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || '',
  baseURL: process.env.DEEPSEEK_BASE_URL || undefined,
});

export async function POST(req: NextRequest) {
  try {
    const { jurisdiction, assetInventory, debtInventory, custodySituation, incomeEvidence, negotiationStance } = await req.json();

    const prompt = `You are an expert family law attorney specializing in divorce mediation and settlement. Generate a comprehensive divorce settlement proposal.

## INPUT
- **Jurisdiction:** ${jurisdiction || 'Not specified — provide general analysis'}
- **Assets:** ${assetInventory || 'Not specified'}
- **Debts:** ${debtInventory || 'Not specified'}
- **Custody Situation:** ${custodySituation || 'Not applicable or not specified'}
- **Income Evidence:** ${incomeEvidence || 'Not specified'}
- **Negotiation Stance:** ${negotiationStance}

## OUTPUT FORMAT
Produce a comprehensive settlement proposal in markdown:

### 📋 SETTLEMENT OVERVIEW
Summary of the proposed settlement framework and key principles applied.

### 🏠 PROPERTY DIVISION PROPOSAL
Analyze assets under ${jurisdiction || 'general community property / equitable distribution'} principles:
| Asset | Estimated Value | Proposed Division (Party A) | Proposed Division (Party B) | Rationale |
|-------|----------------|---------------------------|---------------------------|-----------|
| Real Estate | | | | |
| Vehicles | | | | |
| Bank Accounts | | | | |
| Retirement Accounts | | | | |
| Investments | | | | |
| Business Interests | | | | |
| Other Assets | | | | |
| **TOTAL** | | | | |

### 💳 DEBT ALLOCATION
| Debt | Amount | Proposed Responsible Party | Rationale |
|------|--------|---------------------------|-----------|
| Mortgage | | | |
| Auto Loans | | | |
| Credit Cards | | | |
| Student Loans | | | |
| Tax Debt | | | |
| Other | | | |
| **TOTAL** | | | |

### 👨‍👧 CUSTODY & PARENTING ARRANGEMENT
${custodySituation ? 'Based on provided custody situation:' : '(No custody information provided — outline general framework)'}
- Legal custody proposal (joint vs. sole)
- Physical custody schedule
  - Primary residence
  - Visitation / parenting time schedule
  - Holiday and vacation allocation
- Decision-making authority
- Communication protocols
- Child support provisions

### 💰 CHILD SUPPORT ESTIMATE
| Item | Amount |
|------|--------|
| Basic support obligation | |
| Healthcare add-on | |
| Childcare add-on | |
| Special expenses | |
| **Total monthly** | |

Note: Based on state guidelines for ${jurisdiction || 'the applicable state'}. Actual calculation requires specific income figures and parenting time.

### 💵 ALIMONY / SPOUSAL SUPPORT ESTIMATE
- Type of support recommended (transitional, rehabilitative, permanent)
- Duration estimate
- Amount estimate based on income disparity
- Factors considered (length of marriage, earning capacity, contributions, etc.)
- Tax implications under current law

### 📝 SETTLEMENT AGREEMENT DRAFT (Key Provisions)
Draft language for key agreement sections:
1. Recitals and Definitions
2. Property and Debt Division
3. Parenting Plan
4. Child Support
5. Spousal Support
6. Confidentiality
7. Dispute Resolution
8. Integration Clause

### ⚖️ NEGOTIATION STRATEGY NOTES
Notes based on ${negotiationStance} approach:
- Strengths and leverage points
- Areas of potential compromise
- BATNA (Best Alternative to Negotiated Agreement)
- Recommended trade-offs

---

DISCLAIMER: This is a settlement framework for informational purposes only and does not constitute legal advice. Each jurisdiction has specific requirements. Consult a licensed family law attorney before finalizing any settlement.

IMPORTANT: Do not guarantee specific outcomes. Use general legal principles appropriate for ${jurisdiction || 'most U.S. states'}.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.5,
      max_tokens: 4000,
    });

    const output = completion.choices[0]?.message?.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}
