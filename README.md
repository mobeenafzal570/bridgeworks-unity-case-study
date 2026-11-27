# Bridgeworks · Bridge Construction Simulator case study

Bridgeworks is a landscape Unity construction game organized around worksite contracts. This case study covers the level-selection design explored for Bridge Construction Simulator and the Android release check that kept the game available to devices whose hardware profile does not declare landscape support.

[Engineering and design notes](ENGINEERING.md) · [Level-picker prototype excerpt](level-picker-state.mjs)

<p>
  <img src="mission-gallery.jpg" width="310" alt="Mission Gallery concept with contract cards and medals">
  <img src="construction-map.jpg" width="310" alt="Construction Map concept with numbered sites and a contract detail panel">
  <img src="cinematic-briefing.jpg" width="310" alt="Cinematic Briefing concept with a highlighted contract and a progress rail">
</p>

These are design previews. Their medals, progress, and unlock states are sample data.

## Work documented

- **Contract selection**. Explore three presentations for the same ten worksite contracts. Each makes the selected job, completed contracts, and locked jobs visible.
- **Progress and replay**. Preview how the interface communicates completed jobs and medals, replay actions, and prerequisites for unlocking the next job.
- **Android compatibility**. Preserve the Unity activity's landscape orientation while declaring the landscape feature optional in the Android manifest. Verify the signed App Bundle and native library alignment.

## Timeline

- **November 2026** · Level-selection concepts and responsive previews, followed by verification of Android version **1.0.2 (build 3)**.
- **November 27, 2026** · Portfolio case study published.

The repository includes design captures, selected JavaScript from the level-picker prototype, and recorded Android release verification. AI assistance supported the design exploration and case-study preparation.
