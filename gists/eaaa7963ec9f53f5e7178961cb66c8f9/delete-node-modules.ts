// Name: Delete node modules

import "@johnlindquist/kit";

await $`find ~/repos -name 'node_modules' -type d -prune -exec rm -rf '{}' +`;
