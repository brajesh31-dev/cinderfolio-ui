# Contributing to Cinderfolio

Read the [Code of Conduct](CODE_OF_CONDUCT.md), [Architecture](docs/ARCHITECTURE.md), and [Choreography](docs/CHOREOGRAPHY.md) to understand how the original drawings and native input fit together. Propose a focused improvement in the canonical leaf, guide, or workflow rather than restructuring unrelated work.

## Set up and reproduce

Run `npm test` first; the package tests exercise all six import paths offline. Set `CHROMIUM_BIN` to a compatible executable and follow [Verification](docs/VERIFICATION.md) to build and test the staged site. Use a small fictional input sequence. To check an asset, compare the actual browser pose at a meaningful phase and its settled state; focus rings and labels are separate from the drawing.

| Change | Show in review |
| --- | --- |
| Motion or color | Native value still correct; expected original stage or final pose; reduced motion equivalent |
| Input or event | Actual keyboard and/or touch operation, event detail, and silent programmatic assignment |
| Documentation | Links resolve, directions tested, and any version-specific claim correctly scoped |
| Packaging | Offline installation, intended tag registration, licenses and artifacts checked |
| Security | Redacted exact source evidence; private report if important behavior is disclosed |

Use one file per meaningful commit and keep working through the entire change without stopping after the first commit. Update any dependent doc or test. Add original or appropriately licensed artwork only and retain required notices. Don't include private assets or tokens in project Issues. Before release, use the exact SHA and verify the applicable release/Pages/security gates separately. See [Support](SUPPORT.md) and [Release](docs/RELEASING.md).
