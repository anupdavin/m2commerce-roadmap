# M2Commerce — Launch control

Static, dependency-free execution roadmap for an India e-commerce business. Open `index.html` in a browser to preview. No build or backend required.

## Publish
Create a new public repository named `m2commerce-roadmap` (free GitHub Pages hosting). Do not include tax documents, addresses, credentials or other private data. Commit `index.html`, `README.md` and `.nojekyll` to `main`. In Settings → Pages choose Deploy from a branch → main → /(root) → Save. The expected project URL is `https://anupdavin.github.io/m2commerce-roadmap/` after successful deployment. Alternatively upload the included Actions workflow and select GitHub Actions as Pages source instead of branch publishing.

## Iteration
Edit the `stages` array in `index.html`; keep task IDs stable for existing saved progress. Use pull requests for changes. Progress is local to each browser, not automatically shared. Export/import JSON to exchange progress, or update the default task flags in Git for a shared baseline. No authentication or server-side storage is implemented.

## Verification
Official platform links are included in the roadmap. Account-specific fees, product approvals, local pickup serviceability, state GST jurisdiction and actual tax filing periods must be confirmed before launch. Dates are conditional examples. Product compliance checks apply before procurement; optional channels and import branches are not prerequisites to domestic launch.

## Commit verification

After installing the dependencies, run `npx playwright install chromium` and
`npm run hooks:install` once per clone. Each commit tests the staged snapshot.
A failed check blocks the commit. The hooks save the test log and screenshots
under `test-results/pre-commit/` and add the verification result and tested
Git tree to the commit message. GitHub Pages CI reruns the suite and uploads
the screenshots for remote review.

The business goal is defined in `roadmapGoal` in `index.html`. Set a field's
display text in `value` and set `ownerConfirmed` to `true` only after owner
confirmation. The outcome can display a draft while confirmation is pending.
