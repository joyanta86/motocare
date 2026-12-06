# Versioning

The repository uses Git tags to identify each published update.

- Baseline: `v1.0.0`
- Each successful push to `main`: an annotated tag `v1.0.N`, where `N` is the GitHub Actions run number.
- The tag points to the exact commit from that push. Tags do not change the website files.

## First-time setup

Create and push the baseline tag once, before the first push that runs the version workflow:

```powershell
git tag -a v1.0.0 -m "Motocare prototype v1.0.0"
git push origin v1.0.0
```

After `.github/workflows/version.yml` is committed and pushed to `main`, GitHub Actions creates the next version tag automatically on each push.

## If a tag is missing

Open the repository's **Actions** tab and check the “Version every main update” run. The workflow needs Actions enabled and `GITHUB_TOKEN` write access to repository contents so it can push the tag.
