# Lab 05 Report — Builds, Dependencies and Versioned Artifacts

**Student Name:** [Your Name]  
**Roll Number:** [Your Roll Number]  
**Course:** DevOps Principles and Practices  
**Repository URL:** [Your GitHub Repository URL]  
**Published Package/Release URL:** [Your Actual Package or Release URL]

## 1. Dependency Analysis

I declared one direct dependency, `markdown-it`. npm installed additional transitive dependencies required by the renderer.

**Actual dependency tree:**

Paste your actual `npm ls --all` output here.

**Deduplication explanation:**

The `deduped` entry indicates that npm reused a compatible installed copy of a dependency instead of installing a separate copy at that location. If the dependency version requirements were incompatible, npm might have needed multiple versions in the dependency tree.

## 2. Version Ranges

The range `^15.0.3` permits compatible releases greater than or equal to `15.0.3` and lower than `16.0.0`. It does not permit version `16.0.0` or higher. Without a lock file, the resolved version can change over time, making builds less repeatable.

## 3. Lock File and Reproducibility

The `package-lock.json` records exact resolved dependency versions and package integrity checksums, including information for transitive dependencies that `package.json` does not fully specify.

**First installation hash:**

Paste the output from `/tmp/h1`.

**Second installation hash:**

Paste the output from `/tmp/h2`.

**Result:** [State whether the comparison printed IDENTICAL.]

**npm ci mismatch experiment:**

Paste the actual error from the temporary manifest/lock-file mismatch.

The refusal is desirable because it prevents npm from silently installing a dependency tree that differs from the committed lock file.

## 4. Versioning Decision

**Selected version:** [Your version]

**Reason:** [Explain whether the change is backward-compatible and what an existing consumer would need to do.]

The version tag in Git is: [Your matching tag].

## 5. Artifact Contents

**Artifact filename:** [Your .tgz filename]

**Archive listing:**

Paste the output from `tar -tzf` here.

Explain why each included file is needed. Confirm that `node_modules/`, `out/`, `src/`, and `test/` are not unintentionally included in the package.

## 6. Consumer Verification

Describe how you installed the artifact into a clean directory and ran `npx devops-build` to generate HTML.

Paste the relevant command output and the actual consumer `npm ls --all` output.

## 7. devDependencies Experiment

Paste the actual dependency tree from the broken consumer experiment.

Explain that `markdown-it` was declared as a development-only dependency, so it was not installed as a runtime dependency of the consumer. Moving it back under `dependencies` corrected the package.

## 8. Publishing

**Published package/release URL:** [Actual URL]

Explain how you verified the published version and tested it as a consumer. Record the result of attempting to publish the same version again, and explain why immutable versions protect downstream users.

## 9. Fallbacks

State whether you used the supplied Lab 02 fallback files or the GitHub Release fallback for publishing. If neither was used, say so.
