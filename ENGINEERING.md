# Design and engineering notes

## Compare layouts with one contract model

The Mission Gallery makes jobs easy to scan in a card grid. The Construction Map shows their order as a route and keeps details beside the selection. The Cinematic Briefing gives the current job more room and places the other contracts in a rail. All three reuse the same ten entries, including the title, work type, target time, and sample medal state.

The prototype's selected contract changes the brief and its action. Completed jobs offer replay. Available jobs offer start. Locked jobs identify the preceding job and disable the launch action. The published sample contains the catalog and status-label logic used by the prototype. A local Node check verified the ten IDs and representative labels for each state.

## Keep landscape presentation without a hardware filter

The Android manifest distinguishes the activity's requested orientation from the features required to install the app. The release fix kept the activity in landscape and made the landscape hardware feature optional. Recorded build checks verified that distinction in the final manifest and checked the signed bundle's integrity and native library alignment. The recorded build was Android 1.0.2, build 3.
