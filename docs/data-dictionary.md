# Data Dictionary — RootCause 

This document describes all four tables in the database, their columns, data types, and business definitions. The tables are created in `database/schema.sql`.

---

## Table of Contents

1. [questions](#1-questions)  
2. [answer\_options](#2-answer_options)  
3. [survey\_responses](#3-survey_responses)  
4. [response\_answers](#4-response_answers)  
5. [How the tables relate](#5-how-the-tables-relate)

---

## 1\. questions

One row per quiz question. Reference data, loaded once from seed files.

| Column | Type | Description |
| :---- | :---- | :---- |
| `question_id` | ID | Primary key. Unique identifier for each question. |
| `section` | Categorical | Quiz section the question belongs to. Values: `hair_type_pattern`, `density_porosity`, `color_treatment`, `current_concerns`, `heat_styling`, `lifestyle_environment`, `mechanical_damage`, `goals`. |
| `question_text` | String | The question as shown to the user. |
| `allows_multiple` | Boolean | Indicates whether the user can select more than one answer (`TRUE`) or only one (`FALSE`). Defaults to `FALSE`. |
| `display_order` | Integer | Position of the question in the quiz. |

---

## 2\. answer\_options

One row per possible answer. Each answer belongs to exactly one question. Reference data, loaded once from seed files.

| Column | Type | Description |
| :---- | :---- | :---- |
| `answer_id` | ID | Primary key. Unique identifier for each answer option. |
| `question_id` | ID (FK) | Foreign key referencing `questions.question_id`. |
| `answer_text` | String | The answer as shown to the user. |
| `display_order` | Integer | Position of the answer under its question. |

---

## 3\. survey\_responses

One row per completed quiz. This is the central entity for response data.

| Column | Type | Description |
| :---- | :---- | :---- |
| `response_id` | ID | Primary key. Unique identifier for each quiz submission. |
| `submitted_at` | Datetime | Timestamp when the quiz was submitted. Defaults to the current time. |

---

## 4\. response\_answers

One row per answer a user gave. A multi-select question produces several rows for the same response. A skipped or not-applicable question produces no row.

| Column | Type | Description |
| :---- | :---- | :---- |
| `response_id` | ID (FK) | Part of the primary key. Foreign key referencing `survey_responses.response_id`. |
| `question_id` | ID (FK) | Part of the primary key. Foreign key referencing `questions.question_id`. |
| `answer_id` | ID (FK) | Part of the primary key. Foreign key referencing `answer_options.answer_id`. |

**Note:** the primary key is the combination of all three columns, so the same answer cannot be recorded twice for one response. The database does not yet check that `answer_id` belongs to the question in `question_id`.

---

## 5\. How the tables relate

| From | To | Relationship | Meaning |
| :---- | :---- | :---- | :---- |
| `questions` | `answer_options` | One to many | One question has several possible answers. |
| `survey_responses` | `response_answers` | One to many | One submission contains many answers. |
| `questions` | `response_answers` | One to many | One question is answered in many submissions. |
| `answer_options` | `response_answers` | One to many | One answer option is chosen in many submissions. |

