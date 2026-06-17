# Project Constitution (Claude/Gemini)

## Overview
This file serves as the Project Constitution for the AI-powered Event Traffic Intelligence Platform.

## Data Schemas
Defined in `gemini.md`.

## Behavioral Rules
- Data-driven decision making, not experience-driven.
- Must include a post-event learning system (model feedback loop).
- Focus strictly on quantifiable impacts.

## Architectural Invariants
- The system must treat the local dataset as the Source of Truth during Phase 2-6.
- Code components must be completely modular to allow swapping CSV ingestion with API streaming ingestion later without rewriting business logic.
- The output payload must strictly adhere to the shape defined in `gemini.md`.
