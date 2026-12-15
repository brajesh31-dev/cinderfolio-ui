# Troubleshooting Cinderfolio

| Symptom | Check |
| --- | --- |
| The element is empty or unregistered | Serve modules via HTTP, check the import path and JS MIME type, and confirm the tag matches the selected leaf |
| The gallery works but a standalone route is missing | Use a repository-relative path; compare the Pages source marker and the build's staged files |
| It looks settled immediately | With reduced motion this is intentional. Check the value and final pose instead of looking for stepped animation |
| The registration image seems farther from the pins than the displayed value | The drawing exaggerates displacement for clarity; read the actual signed value. Zero is aligned |
| Matte Wipe has no line at zero or 100 | The optical seam is intentionally absent at those endpoints |
| Programmatic assignment emits no event | This is by design; properties hydrate silently and native user actions emit `cinder-change` |
| Host form omits the value | The element is not a form-associated control. Use a named host input with appropriate validation |
| A GitHub package returns not found | Confirm the scoped GitHub registry, entitlement and version. Don't assume it is on public npm |
| Chromium verification cannot launch | Set `CHROMIUM_BIN` to a compatible executable and check the documented Node runtime |

Use [Support](../SUPPORT.md) with the exact route, commit or release, what the user did, and what native value/event/pose differed. Do not include personal media or tokens.
