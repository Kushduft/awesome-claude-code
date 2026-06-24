# CLAUDE.md

This file is read by Claude Code at session start. It documents the codebase structure, development workflows, and conventions AI assistants must follow when working in this repository.

## Project Overview

**awesome-claude-code** is a curated directory of Claude Code resources: skills, hooks, slash-commands, status lines, workflows, tooling, CLAUDE.md files, alternative clients, and official documentation links.

Architecture is **CSV-first**: `THE_RESOURCES_TABLE.csv` is the single source of truth for all resource entries. `README.md` and `README_ALTERNATIVES/` are **generated outputs** — never edit them directly.

## Setup

Requires Python 3.11+ (`.python-version` pins the version).

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -e ".[dev]"
pre-commit install
```

Set `GITHUB_TOKEN` to avoid GitHub API rate limits during validation and resource downloads.

## Key Commands

All commands run from the **repo root** via `make`:

| Command | Purpose |
|---|---|
| `make generate` | Regenerate `README.md` + `README_ALTERNATIVES/` from CSV |
| `make sort` | Sort `THE_RESOURCES_TABLE.csv` by category/subcategory/name |
| `make validate` | Validate all URLs in the CSV |
| `make validate-single URL=<url>` | Validate a single resource URL |
| `make test` | Run pytest suite |
| `make coverage` | Run pytest with HTML + XML coverage report |
| `make format` | Fix formatting with ruff (lint + format) |
| `make format-check` | Check formatting without fixing |
| `make mypy` | Run mypy type checks |
| `make ci` | format-check + mypy + test + docs-tree-check (mirrors CI) |
| `make add-category` | Interactive tool to add a new category |
| `make generate-toc-assets` | Regenerate subcategory TOC SVGs after adding subcategories |
| `make generate-resource-id` | Interactive resource ID generator |
| `make test-regenerate` | Delete + regenerate READMEs and fail if working tree is dirty |
| `make download-resources` | Download active resources from GitHub |
| `make docs-tree` | Update the README-GENERATION file tree |
| `make clean` | Remove caches and test artifacts |

Run `make help` for the full list with descriptions.

## Repository Layout

```
awesome-claude-code/
├── THE_RESOURCES_TABLE.csv        # Primary data — single source of truth
├── acc-config.yaml                # Root README style + style selector config
├── pyproject.toml                 # Package metadata, dependencies, tool config
├── Makefile                       # All dev workflow targets
├── templates/
│   ├── categories.yaml            # Single source of truth for all categories
│   ├── README_EXTRA.template.md   # Visual (Extra) README template
│   ├── README_CLASSIC.template.md # Classic README template
│   ├── README_AWESOME.template.md # Awesome README template
│   ├── announcements.yaml         # Changelog entries (YAML, rendered collapsible)
│   ├── footer.template.md         # Shared README footer
│   └── resource-overrides.yaml    # Manual overrides for URL validation
├── scripts/                       # All automation as Python subpackages
│   ├── readme/                    # README generation pipeline
│   ├── resources/                 # CSV manipulation, sorting, submission
│   ├── validation/                # URL and link validators
│   ├── categories/                # Category management tooling
│   ├── badges/                    # Badge notification scripts
│   ├── ticker/                    # Animated repo-ticker SVG generation
│   ├── ids/                       # Resource ID generation
│   ├── graphics/                  # SVG logo generation
│   ├── maintenance/               # Repo chores
│   ├── utils/                     # Shared git/GitHub helpers
│   ├── testing/                   # Integration and cycle tests
│   └── archive/                   # Deprecated scripts (excluded from lint/mypy)
├── tests/                         # pytest tests mirroring scripts/ structure
│   └── fixtures/                  # Test fixture data
├── data/
│   ├── repo-ticker.csv            # Current repo stats for the animated ticker
│   └── repo-ticker-previous.csv   # Previous stats (for delta calculation)
├── assets/                        # SVG badges, logos, TOC assets
├── tools/                         # Non-scripts tooling (readme_tree, etc.)
├── .claude/commands/
│   └── evaluate-repository.md     # /evaluate-repository slash command
└── .github/
    ├── workflows/                 # CI/CD pipelines
    └── ISSUE_TEMPLATE/            # Resource submission issue form
```

## Coding Conventions

### Imports and module execution

All scripts import as `scripts.*`. Imports resolve reliably when running from the repo root (the default). Always prefer module invocation:

```bash
# Correct
python -m scripts.readme.generate_readme
python -m scripts.validation.validate_links

# If ModuleNotFoundError occurs
export PYTHONPATH=$(pwd)
```

### Path resolution

Never hardcode paths or use `..` traversal. Resolve all paths from `REPO_ROOT`:

```python
from pathlib import Path
from scripts.utils.repo_root import find_repo_root

REPO_ROOT = find_repo_root(Path(__file__))
CSV_PATH = REPO_ROOT / "THE_RESOURCES_TABLE.csv"
```

### Type checking

- Type hints are required throughout (`py.typed` marker is present)
- Run `make mypy` before committing
- `scripts/archive/` is excluded from mypy

### Code style

- **Linter/formatter**: `ruff` (configured in `pyproject.toml`)
- **Line length**: 100 characters
- **Import ordering**: `isort` rules enforced via ruff (`known-first-party = ["scripts"]`)
- `scripts/archive/` is excluded from all ruff rules
- Run `make format` to auto-fix, `make format-check` to verify

### Pre-commit hooks

The `.pre-commit-config.yaml` runs on every commit:
1. Standard file checks (large files, YAML/JSON validity, merge conflicts, private keys)
2. `ruff` lint + format (auto-fix)
3. `make test` (full pytest suite)
4. README regeneration check (ensures `README.md` stays in sync with CSV)

## Data Model

### THE_RESOURCES_TABLE.csv

Every resource is a row. Key columns include category, subcategory, display name, URL, description, and license. The CSV is always sorted by category → subcategory → display name (enforced by `make sort`, which `make generate` calls automatically).

### Category system

`templates/categories.yaml` is the **only place** to define or modify categories. All scripts read from it automatically via `scripts.categories.category_utils.category_manager` (singleton). Structure:

```yaml
categories:
  - id: skills              # Stable ID (used in resource IDs, backward-compat)
    name: "Agent Skills"    # Display name — title case plural
    prefix: skill           # Resource ID prefix
    icon: "🤖"
    order: 1
    description: |
      ...
    subcategories:
      - id: general
        name: "General"
```

**Naming convention**: category display names use title case plural (e.g., `"Status Lines"` not `"Statusline"`). The `id` field is for backward compatibility and should not change after a category is created.

### Resource IDs

IDs follow the pattern `<prefix>-<slug>` (e.g., `cmd-commit-push-pr`). Use `make generate-resource-id` for interactive generation. The `scripts.ids.resource_id` module provides the shared `generate_resource_id()` function.

## Workflows

### Adding a resource

**Preferred (automated)**: Submit via the GitHub Issue form (`.github/ISSUE_TEMPLATE/recommend-resource.yml`). The `validate-new-issue.yml` workflow validates automatically; maintainers approve with `/approve`.

**Manual (admin/backup)**:
1. Edit `THE_RESOURCES_TABLE.csv` (add a row)
2. Run `make sort && make generate`
3. Run `make validate-single URL=<url>` to verify the link

### Adding a category

1. Edit `templates/categories.yaml` — add the new category entry
2. Update `.github/ISSUE_TEMPLATE/recommend-resource.yml` to add the category to the dropdown
3. If subcategories were added: run `make generate-toc-assets`
4. Run `make generate`

No code changes are needed — all scripts pick up new categories automatically from `categories.yaml`.

### Updating announcements

Edit `templates/announcements.yaml`. Format:

```yaml
- date: "YYYY-MM-DD"
  title: "Optional title"
  items:
    - "Simple text item"
    - summary: "Collapsible item heading"
      text: "Expanded detail text"
```

Run `make generate` after editing.

### README generation

`README.md` and all files under `README_ALTERNATIVES/` are **generated**. The root style is set by `readme.root_style` in `acc-config.yaml` (options: `extra`, `classic`, `awesome`, `flat`).

To verify generation is in sync: `make test-regenerate` (requires a clean working tree).

## CI/CD

**`.github/workflows/ci.yml`**: runs `make ci` on every push and pull request using Python 3.11.

`make ci` runs in order:
1. `make format-check` — ruff lint + format check
2. `make mypy` — type checking
3. `make test` — pytest suite
4. `make docs-tree-check` — verifies the docs file tree is up to date

Other workflows:
- `validate-new-issue.yml` — validates resource submissions from GitHub Issues
- `handle-resource-submission-commands.yml` — handles `/approve` on issue submissions
- `validate-links.yml` — periodic URL validation
- `update-repo-ticker.yml` — updates `data/repo-ticker.csv` and regenerates ticker SVGs
- `notify-on-merge.yml` — sends badge notifications when resource PRs are merged
- `close-resource-pr.yml` / `close-resource-prs.yml` — cleanup workflows

## Environment Variables

| Variable | Purpose |
|---|---|
| `GITHUB_TOKEN` | GitHub API access (avoid rate limits during validate/download) |
| `AWESOME_CC_PAT_PUBLIC_REPO` | Used by badge notification scripts |
| `AWESOME_CC_FORK_REMOTE` | Git remote for fork (default: `origin`) |
| `AWESOME_CC_UPSTREAM_REMOTE` | Git remote for upstream (default: `upstream`) |

## What Not To Do

- **Never edit `README.md` directly** — it is generated from CSV + templates. Run `make generate` instead.
- **Never edit files under `README_ALTERNATIVES/`** — also generated.
- **Never hardcode paths** — always use `find_repo_root()` and build paths from `REPO_ROOT`.
- **Never run scripts with relative imports** from inside a subdirectory — run from repo root or set `PYTHONPATH`.
- **Never skip pre-commit hooks** — they enforce README sync and test passing.
