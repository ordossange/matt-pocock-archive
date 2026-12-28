// Name: Stop Work
// Description: It's the end of the day! Time to chill.

import "@johnlindquist/kit";

const appsToClose = [
  `Slack`,
  `Discord`,
  `QuickTime Player`,
  `Centered`,
  `Electron`,
  `Terminal`,
  `Preview`,
  `Zoom`,
];

for (const app of appsToClose) {
  try {
    await $`killall "${app}"`;
  } catch (e) {}
}

await applescript(`
  tell windows of application "Google Chrome"
    close (every tab whose URL contains "mail.google")
    close (every tab whose URL contains "twitter")
    close (every tab whose URL contains "github")
    close (every tab whose URL contains "convertkit")
    close (every tab whose URL contains "stripe")
  end tell
`);
