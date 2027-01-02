# AI hallucination: brief (not shown in video)

## Verified facts
1. Hallucination = plausible but false statements from a language model. https://openai.com/index/why-language-models-hallucinate/
2. Pretraining is next-word prediction on fluent text, with no true/false labels. Regular patterns (spelling) improve with scale; rare arbitrary facts (a birthday) cannot be predicted from patterns. Same URL.
3. A chatbot asked for a researcher's PhD dissertation title gave three different answers, all wrong; birthday likewise. Same URL.
4. Accuracy-only scoring rewards guessing: a birthday guess has 1 in 365 chance, "I don't know" scores zero. Same URL.
5. SimpleQA (GPT-5 System Card table): model A abstained 52%, wrong 26%, right 22%. Model B abstained 1%, wrong 75%, right 24%. Same URL.
6. Proposed fix: penalize confident errors more than uncertainty, partial credit for saying unsure. Same URL, paper https://arxiv.org/abs/2509.04664
7. Mata v. Avianca (US, 2023): lawyers filed non-existent court cases produced by a chatbot; the chatbot said they were real; $5,000 penalty. https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1:2022cv01461/575368/54 and https://www.cnbc.com/2023/05/30/chatgpt-cited-bogus-cases-for-a-new-york-federal-court-filing.html
8. Allowing the model to say it does not know reduces false answers but does not remove them. https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations

## Limits and uncertainties
- Facts 3 to 6 come from one company's research (OpenAI). The video states the mechanism plainly and names no brand.
- Sources 7 and 8 were read as search summaries, not full documents.
- "Next word" is a simplification of next-token prediction.
- Rates in fact 5 are for one benchmark and two specific models, not all AI. The script says "একটা পরীক্ষায়".
- 2026 hallucination-rate figures conflict between sources, so none are used.
