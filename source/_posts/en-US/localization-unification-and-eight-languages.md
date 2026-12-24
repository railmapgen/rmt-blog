---
title: Unifying Terminology, Refining Five Languages, and Expanding to Eight Across Rail Map Toolkit
date: 2026-12-24 00:00:00
lang: en-US
tags:
  - Rail Map Toolkit
  - Localization
  - Update
---

Over the past few months, we completed two major localization initiatives across Rail Map Toolkit. First, we filled in missing translations, unified terminology, and refined all five existing interface languages (Simplified Chinese, Hong Kong Traditional Chinese, English, Japanese, and Korean) around a shared public glossary. Building on that foundation, we have now added French, Spanish, and Russian support across our apps and blog, bringing the toolkit to eight languages.

<!-- more -->

---

## 1. Why unify terminology and refine five languages first?

As Rail Map Toolkit grew from a single utility into an ecosystem spanning the main portal, Rail Map Generator, Rail Map Painter, Rail Map Painter Designer, Rail Map Painter Gallery, Palette, Rail Map Generator Templates, Rail Map Announcer, Rail Sign Generator, and our blog, translations maintained independently across repositories gradually drifted:

- **Inconsistent naming for the same concept**: The same feature could appear under different labels across apps—or even within different modals of the same app. Railway lines and geometric line segments were sometimes conflated, and product names alternated between bare abbreviations (`RMG`, `RMP`) and full names.
- **Missing entries and historical mistranslations**: Japanese and Korean interfaces had untranslated strings left in English, along with occasional literal or machine-translated phrasing.
- **Duplicated and obsolete keys**: Common actions were duplicated across repos, while keys belonging to retired features lingered in translation files.

Before adding new languages, we cleaned up the foundation across every repository:

1. **Completed Japanese and Korean UI translations and removed unused keys**: Missing Japanese and Korean entries were filled in across apps, and obsolete translation keys were pruned to keep maintenance sustainable.
2. **Published a cross-repository Localization Glossary**: We documented our shared terminology on the GitHub Wiki in the [Localization Glossary](https://github.com/railmapgen/railmapgen.github.io/wiki/Localization-Glossary), using Simplified Chinese as the semantic anchor to disambiguate polysemous terms.
3. **Expanded full product names and consolidated shared strings**: Bare abbreviations in UI copy were replaced with full localized product names, and common vocabulary, product names, and subscription names were centralized in `@railmapgen/rmg-translate`.

The key principles and representative fixes for the five existing languages are summarized below:

| Language | Guiding principles | Representative examples |
|---|---|---|
| Simplified Chinese (`zh-Hans`) | Semantic anchor; split polysemous terms by context | `Line` split into railway line (`线路`), line segment (`线段`), text line (`行`), and stroke (`描边`); `Translate` split into coordinate translation (`平移`) vs language translation (`翻译`); `Style` split into system style (`风格`) vs local element style (`样式`) |
| Traditional Chinese (`zh-Hant`, Hong Kong) | Follow Hong Kong usage and strict `綫` vs `線` distinction; remove Simplified leaks | `綫` for railway terms (`路綫`, `共綫`, `路綫圖`) and `線` for geometry/timeline (`線段`, `時間線`); standardized terms such as `轉乘`, `產生器`, `月台`, `上載`, and `闊度` |
| Japanese (`ja`) | Kanji-first readability while keeping natural katakana; remove Chinese-style literal coinages | Standardized kanji terms (`調色板`, `線分`, `描画領域`, `乗降場`) alongside natural katakana (`ログイン`, `サイト`, `フィルター`) |
| Korean (`ko`) | Standardize the `철도` product prefix, follow National Institute of Korean Language romanization for Chinese cities, and fix mistranslations | Standardized city names (`상하이`, `베이징`, `광저우`); fixed `Dominant baseline` from the historical mistranslation `바셀린` to `기준선` |
| English (`en`) | Sentence case for UI labels and buttons, British spelling baseline, and full product names | Consistent `colour`, `centre`, and `grey`, with full product names replacing bare abbreviations |

---

## 2. Expanding from five languages to eight: French, Spanish, and Russian

With a shared glossary and centralized base package in place, scaling to three new European languages became a systematic process rather than ad-hoc translation. We expanded the glossary, `@railmapgen/rmg-translate`, our blog, and all nine user-facing apps to support French (`fr`), Spanish (`es`), and Russian (`ru`).

Three principles guided the rollout:

- **Full localization of product and subscription names**: Rail Map Toolkit is localized as *Boîte à outils de plans ferroviaires* (French), *Kit de planos ferroviarios* (Spanish), and *Набор для схем линий* (Russian). Subscription names follow railway signal terminology: *Voie libre* / *Vía libre* / *Путь свободен* (Proceed Signal) and *Arrêt et avance* / *Parada y avance* / *Остановка и следование* (Stop and Proceed).
- **Preserving semantic distinctions**: The same conceptual splits apply across all three new languages—distinguishing railway lines from geometric segments (*Ligne* / *Segment*, *Línea* / *Segmento*, *Линия* / *Сегмент*) and coordinate translation from language translation.
- **Polishing code and UX details beyond JSON files**:
  - **Localized language switcher**: Instead of a hardcoded multi-language slash string, the language menu entry now adapts to the active locale (`语言` / `語言` / `Language` / `言語` / `언어` / `Langue` / `Idioma` / `Язык`), and apps dynamically read supported languages from `@railmapgen/rmg-translate`.
  - **Locale-aware formatting and documentation**: Added `date-fns` relative-time locales for Palette and Rail Map Generator Templates, localized European/Russian date formats and station/tool ordering in Rail Map Painter, and added complete French, Spanish, and Russian tutorials for Rail Sign Generator.
  - **Cross-app consistency audit**: Audited thousands of keys across all nine apps for key parity, placeholder and rich-text tag integrity (`{{var}}`, `<0>...</0>`), consistent ellipsis (`...` / `…`) suffixes, French grammatical agreement, and Russian case inflection.

Here is an overview of the eight-language rollout:

| Component / App | Update scope | Highlights |
|---|---|---|
| Shared package (`@railmapgen/rmg-translate` v3.6.0) | Base vocabulary, language metadata, and full 8-language product/subscription names | Single source of truth enabling dynamic language lists across apps |
| Main Portal (`railmapgen.github.io`) | French, Spanish, and Russian UI and navigation | Localized language selector covering account, subscription, and global settings |
| Core Creation Apps (Generator, Painter, Designer) | Full French, Spanish, and Russian UI across 260 / 1,088 / 701 keys | Localized ordering, tool fallbacks, and European/Russian date formatting in Rail Map Painter |
| Companion Tools & Resource Hubs (Palette, Templates, Gallery, Announcer, Sign Generator) | Full 8-language UI support | `date-fns` locales in Palette & Templates; dynamic language menus; full 3-language tutorials in Rail Sign Generator |
| Blog & Glossary Wiki (`rmt-blog` & GitHub Wiki) | Added French, Spanish, and Russian blog support; expanded Wiki glossary to 8 languages | Shared reference baseline for future articles and community contributions |

---

## 3. What is (and is not) covered

To set clear expectations for users:

- **Covered**: All user-facing application interfaces, settings panels, modals, Rail Sign Generator tutorials, shared terminology, and blog posts.
- **Not changed in this update**: Community submission names in Rail Map Painter Gallery, city and line catalog data in Palette and Rail Map Generator Templates, TTS voice banks in Rail Map Announcer, and city-specific station sign styles. These represent regional data collections and remain unchanged.

---

## 4. Help us keep improving

Natural railway and vector-drawing terminology varies across regions, and there is always room to make translations feel even more idiomatic. Our full eight-language reference is publicly maintained on the GitHub Wiki:

[Rail Map Toolkit Localization Glossary](https://github.com/railmapgen/railmapgen.github.io/wiki/Localization-Glossary)

If you notice awkward phrasing, ambiguity, or a more natural local railway term in any language, please feel free to open an issue or pull request in the relevant repository. Thank you for creating with us and helping make Rail Map Toolkit more welcoming for users around the world!
