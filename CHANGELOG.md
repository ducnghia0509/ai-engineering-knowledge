# Changelog

Tất cả thay đổi đáng chú ý của dự án sẽ được ghi lại tại đây.

Định dạng dựa theo [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
và dự án tuân theo [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- Tái cấu trúc repo từ generic project template thành
  AI-Ready Engineering Knowledge & Agent Operating Framework: 5 layer
  (Project Knowledge, Evidence & Traceability, Agent Instruction,
  Skills & Workflow, Governance & Evaluation).

### Added

- `SPECIFICATION.md`: mô hình evidence và agent operating loop.
- `templates/`: 5 knowledge templates (PROJECT_OVERVIEW, FEATURES,
  ARCHITECTURE, ENGINEERING_KNOWLEDGE, DEVELOPMENT_GUIDE).
- `schemas/`: evidence, knowledge-entry, project-profile JSON schemas.
- `agents/`: AGENTS.md (neutral core) + adapter cho Claude/Codex/Gemini/Copilot.
- `skills/`: 7 skill (repository-discovery, knowledge-extraction,
  architecture-analysis, production-reality-analysis,
  documentation-generation, documentation-audit, knowledge-maintenance).
- `workflows/`: 6 workflow nối các skill lại (bootstrap-project,
  existing-project-analysis, implement-feature, investigate-bug,
  review-architecture, synchronize-knowledge).
- `governance/`: knowledge-freshness, agent-compliance, quality-rubric.
