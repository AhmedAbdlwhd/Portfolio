---
title: University FAQ Chatbot
summary: An NLP chatbot that answers student questions instantly — and says "I don't know" instead of guessing.
tags: [NLP, ML]
stack: [Python, NLTK, scikit-learn, pandas, Streamlit]
date: 2026-03
featured: true
order: 1
repo: https://github.com/AhmedAbdlwhd/faq-chatbot
context: Built during my ArpuPlus AI Engineer internship
pipeline:
  - label: Question
    detail: "typed by a student"
  - label: Clean
    detail: "NLTK + synonym map"
  - label: Vectorise
    detail: "TF-IDF"
  - label: Match
    detail: "cosine similarity"
  - label: Check
    detail: "score ≥ 0.40?"
  - label: Respond
    detail: "answer, or fallback + log"
metric:
  value: "15/15"
  label: off-topic questions correctly refused in testing
visual:
  type: chat
  question: How do I enroll?
  answer: "Matched → “How can I apply for admission?”"
  note: paraphrase understood via lemmas + synonyms
images:
  - src: /projects/faq-chatbot/screenshot.png
    alt: Streamlit chat app answering "How do I apply for admission?" at 100% confidence and "What are the tuition fees?" at 89.44%, and replying with a safe fallback to "Who won the World Cup?", with an unknown-questions log in the sidebar.
    caption: Two confident answers, one honest "I don't know" — and the unknown question logged in the sidebar.
---

## Problem

Students ask the same questions over and over. Staff spend time repeating answers that already exist in an FAQ — and a chatbot that confidently gives the *wrong* answer is worse than none at all.

## Approach

- **Preprocessing pipeline** with NLTK: lowercase → domain synonym map (`enroll → apply`, `tuition → fees`, `dorm → housing`) → tokenize → remove stopwords → lemmatize.
- **Retrieval** with a scikit-learn `TfidfVectorizer` fitted once at startup, then cosine similarity to find the closest FAQ.
- **Confidence threshold (0.40):** below it, the bot gives a safe fallback instead of a wrong answer.
- **Gap logging:** low-confidence questions are written to a CSV and shown live in the sidebar, so admins know which FAQs to add next.
- **Two interfaces** — a Streamlit chat app and a CLI — sharing one engine module.

## Results

- Paraphrased questions like *"How do I enroll?"* land on the right FAQ without training a model or calling an API.
- In the demo, *"How do I apply for admission?"* matches at 100% confidence and *"What are the tuition fees?"* at 89.44%. An off-topic question (*"Who won the World Cup?"*) scores 0% and gets the fallback — and is logged.
- The knowledge base is a CSV: editing `data/faqs.csv` changes the bot's answers with no code changes.

## Evaluation

The demo questions above share words with the FAQs, so I tested the bot properly: a separate set of **55 questions** that was never used for tuning. 40 are reworded versions of the 20 FAQs (two each), written with *different* vocabulary on purpose, and 15 are off-topic. Threshold left at 0.40.

| Test | Result |
|---|---|
| Off-topic questions correctly refused | **15 / 15** (100%) |
| Reworded questions answered correctly | **14 / 40** (35%) |
| Reworded questions answered *wrongly* with confidence | 13 / 40 (33%) |
| Reworded questions that fell back to "I don't know" | 13 / 40 (33%) |

**What the failures show.** TF-IDF only matches words the question and the FAQ share. *"Can I live on campus?"* never reaches the housing FAQ, and *"How expensive is it to study here?"* never reaches the fees FAQ: no shared keywords, so the score is 0. Worse, when one shared word like *campus* appears, the bot can be confidently wrong (*"Where is the campus?"* matched the library FAQ at 0.66).

The threshold does its main job, since nothing off-topic got through, but it can't catch a confident wrong match. The full test set and every result are in [this CSV](/projects/faq-chatbot/evaluation.csv).

## What I learned

- Classic NLP goes a long way on questions that share keywords with the FAQ, but measuring it on reworded questions showed exactly where it breaks: it matches words, not meaning.
- Preprocessing matters as much as the model.
- A confidence threshold makes a bot safer: it refused every off-topic question. It can't stop a confident wrong match, though; that needs better retrieval, not a different cutoff.
- Splitting preprocessing, vectorization, similarity and UI into modules let me add the CLI without touching the engine.

## Next steps

- Swap TF-IDF for sentence embeddings, then rerun the same 55-question test set and compare (target: well above 14 / 40 on reworded questions, still 15 / 15 refused).
- Admin page to add FAQs from logged unknown questions.
- Unit tests for the preprocessing pipeline.
