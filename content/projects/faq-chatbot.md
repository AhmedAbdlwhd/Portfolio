---
title: University FAQ Chatbot
summary: An NLP chatbot that answers student questions instantly — and says "I don't know" instead of guessing.
tags: [NLP, ML]
stack: [Python, sentence-transformers, scikit-learn, NLTK, pandas, Streamlit, pytest]
date: 2026-03
featured: true
order: 1
repo: https://github.com/AhmedAbdlwhd/faq-chatbot
context: Built during my ArpuPlus AI Engineer internship
pipeline:
  - label: Question
    detail: "typed by a student"
  - label: Embed
    detail: "MiniLM sentence embedding"
  - label: Match
    detail: "cosine similarity"
  - label: Check
    detail: "score ≥ 0.40?"
  - label: Respond
    detail: "answer, or fallback + log"
metric:
  value: "34/40"
  label: reworded questions answered correctly (up from 14/40)
visual:
  type: chat
  question: How do I enroll?
  answer: "Matched → “How can I apply for admission?”"
  note: matched by meaning, not shared words
images:
  - src: /projects/faq-chatbot/screenshot.png
    alt: Streamlit chat app answering "How do I apply for admission?" at 100% confidence and "What are the tuition fees?" at 89.44%, and replying with a safe fallback to "Who won the World Cup?", with an unknown-questions log in the sidebar.
    caption: Version 1 (TF-IDF). Two confident answers, one honest "I don't know", and the unknown question logged in the sidebar.
---

## Problem

Students ask the same questions over and over. Staff spend time repeating answers that already exist in an FAQ — and a chatbot that confidently gives the *wrong* answer is worse than none at all.

## Approach

- **Version 1, TF-IDF:** NLTK preprocessing (lowercase → domain synonym map → tokenize → remove stopwords → lemmatize), a scikit-learn `TfidfVectorizer`, then cosine similarity to find the closest FAQ.
- **Version 2, sentence embeddings (current):** every FAQ is embedded once at startup with `all-MiniLM-L6-v2`, so questions are matched by meaning rather than shared words. TF-IDF stays available as an option for comparison.
- **Confidence threshold (0.40):** below it, the bot gives a safe fallback instead of a wrong answer. It was chosen on a separate validation set, never on the test set.
- **Gap logging:** low-confidence questions are written to a CSV and shown live in the sidebar, so admins know which FAQs to add next.
- **Two interfaces** — a Streamlit chat app and a CLI — sharing one engine module.

## Results

- In the original demo, *"How do I apply for admission?"* matches at 100% confidence and *"What are the tuition fees?"* at 89.44%. An off-topic question (*"Who won the World Cup?"*) scores 0% and gets the fallback — and is logged.
- The knowledge base is a CSV: editing `data/faqs.csv` changes the bot's answers with no code changes.

## Evaluation

The demo questions share words with the FAQs, so they flatter a keyword matcher. To measure the bot properly I used two labelled sets:

- **Validation set (30 questions):** used only to choose the threshold.
- **Test set (55 questions):** 40 reworded versions of the 20 FAQs, written with *different* vocabulary on purpose, plus 15 off-topic questions. Used only to report results.

| Method | Reworded, correct | Confidently wrong | Fell back | Off-topic refused |
|---|---|---|---|---|
| TF-IDF (version 1) | 14 / 40 (35%) | 13 / 40 | 13 / 40 | 15 / 15 |
| **Sentence embeddings (version 2)** | **34 / 40 (85%)** | **5 / 40** | 1 / 40 | **15 / 15** |

**Why version 1 failed:** TF-IDF only matches words the question and the FAQ share. *"Can I live on campus?"* scored 0 against the housing FAQ, and *"Where is the campus?"* was confidently matched to the library FAQ because of the single word *campus*. Embeddings fix both.

**What's still wrong:** most of the 5 remaining errors are near-duplicate FAQs. For example, *"Does the university offer student housing?"* and *"How do I apply for student accommodation?"* are close enough that the model picks the wrong one. That's partly a data problem: merging overlapping FAQs or re-ranking the top matches is next.

**A bug the tests found:** writing unit tests showed the synonym map never fired on a word followed by punctuation (*"tuition?"*), because punctuation was stripped *after* the synonym step. It's fixed now.

Every test question and outcome, for both methods, is in the [evaluation folder on GitHub](https://github.com/AhmedAbdlwhd/faq-chatbot/tree/main/evaluation).

## What I learned

- Measure before you trust a demo. TF-IDF looked fine on demo questions and scored 14 / 40 on reworded ones; embeddings reached 34 / 40 with the same threshold logic.
- Keep tuning data and test data apart, or the results flatter you by construction.
- Preprocessing matters as much as the model.
- A confidence threshold makes a bot safer: both versions refused every off-topic question. It can't stop a confident wrong match, though; better retrieval cut those from 13 to 5.
- Splitting preprocessing, vectorization, similarity and UI into modules let me add the CLI without touching the engine.

## Next steps

- Merge near-duplicate FAQs, or re-rank the top 3 matches, to fix the remaining 5 errors.
- Admin page to add FAQs from logged unknown questions.
