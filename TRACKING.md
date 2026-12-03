# Tracking: migration-botec-calculator

Sent through `shared/cgd-embed.js` to `https://www.cgdev.org`.

| Event | action_type | action_label | action_value | When |
|---|---|---|---|---|
| `interactive_view` | – | – | – | Once on load |
| `interactive_engagement` | `preset` | `scenario` | preset id (`infra`, `policy`, `seasonal`, `nurse`, `refugee`, `uni`) | Scenario dropdown changed |
| `interactive_engagement` | `preset` | `reset` | preset id | Reset clicked |
| `interactive_engagement` | `view_control` | `units` | `usd` or `cg` | Units toggle changed |
| `interactive_engagement` | `adjust` | parameter key (`origin`, `wage`, `ppp`, `remit`, `years`, `family`, `cost`, `flow`, `chance`, `credit`, `share`) | – | Slider released (`change`, not every `input`) |

No slider values are sent, to keep cardinality bounded. Tooltip hovers are not tracked.
