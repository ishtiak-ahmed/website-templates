# Web Builder Templates

This repository serves as the centralized template and patch registry for the **AI Web Builder** ecosystem. It is designed to be consumed programmatically by the `git_manager` service to facilitate rapid, token-efficient website generation.

## 🏗 Repository Structure

The repository uses a dual-branch strategy to separate base source code from incremental refinements.

### `main` Branch (Base Templates)
Contains the "Gold Standard" source code for various project types.
- `/portfolio`: Minimalist personal site template.
- `/saas`: Modern SaaS landing page with pricing components.
- `/restaurant`: Menu-focused layout with reservation hooks.
- `/real-estate`: Property listing and agent contact template.
- `/e-commerce`: Product grid and cart-ready UI.

### `refine` Branch (Evolutionary Patches)
Contains `.patch` files used to modify existing projects without overwriting user customizations.
- `{template}/patches/add-dark-mode.patch`
- `{template}/patches/update-hero-cta.patch`

## ⚙️ Integration

The `WebBuilderService` fetches these files as a ZIP in-memory to:
1. **Build:** Extract a template folder and initialize a local project Git repo.
2. **Refine:** Apply specific `.patch` files via `git apply` to iterate on the design.

---
*Note: This is a system-level repository. Manual changes to file structures may break the automated build pipeline.*