# Artwork and asset pipeline

The five shipped scenes draw from repository-authored Canvas code, using browser drawing and gradients, not downloaded images, audio, or fonts. [NOTICE](../NOTICE.md) and [MIT](../LICENSE) define their terms. The [studio plate](visuals/cinderfolio-plate.svg) is a documentation SVG and is distinct from the live controls.

## Make an intentional visual revision

Preserve the source of each layer and its intended registration. Use Canvas or SVG paths for original linework and a small, repository-local static image for documentation only when it adds meaning. Check a dark plate and a high-brightness layer without sacrificing labels or text alternatives. Keep source, license and author of any new asset clear before distribution; do not silently import an incompatible media asset under the project's MIT license.

Stage the asset through the static build, not the runtime pack unless needed there. Inspect the workbench and standalone page under the GitHub repository subpath, not just a domain-root dev server. Measure the idle state, replay motion at normal and reduced settings, and test keyboard and touch. Preserve the semantic properties and existing artwork unless change is explicitly needed. See [Design system](DESIGN_SYSTEM.md) and [Verification](VERIFICATION.md).
