import { Array as Arr, Effect } from "effect";
import {
  adminSessionOf,
  answer,
  builtWebFolder,
  commandLineServices,
  loginLinkSession,
  startDevServing,
} from "../../../testing/server.ts";
import { createTestAgent, moveClockForward, testClient } from "../../../testing/index.ts";
import { expect, it } from "@effect/vitest";
import type { CookoutClient } from "../../../sdk/index.ts";
import { SCREEN_COOKOUT_ENV } from "../../../../../scripts/lib/screen-cookout-env.ts";

const QUIET_DAYS = 30;
const ONE_DAY = 1;
const NONE = 0;
const UNREACHABLE = "http://127.0.0.1:9/rollback";

interface Board {
  readonly admin: CookoutClient;
  readonly url: string;
}

function callingAnUnreachableHandler({ admin, url }: Board): Effect.Effect<CookoutClient> {
  return Effect.gen(function* callRollback() {
    const { loginLink } = yield* answer(() => admin.createIdentity({ kind: "human", name: "ada" }));
    const token = yield* loginLinkSession({ link: loginLink.link, url });
    const ada = testClient({ env: {}, token, url });
    yield* answer(() => createTestAgent({ by: admin, keyBy: ada, name: "scout", owner: "ada" }));
    yield* answer(() => createTestAgent({ by: admin, keyBy: ada, name: "rollback", owner: "ada" }));
    yield* answer(() => admin.createChannel({ name: "deploys" }));
    yield* answer(() => admin.addCommand({ description: "Roll back", name: "rollback", schema: {}, url: UNREACHABLE }));
    yield* answer(() => ada.callCommand("rollback", { channel: "deploys", data: {} }));
    return ada;
  });
}

function offerTexts(client: CookoutClient): Effect.Effect<readonly string[]> {
  return Effect.map(
    answer(() => client.inbox()),
    ({ deactivationOffers }) => Arr.map(deactivationOffers, ({ text }) => text),
  );
}

it.effect(
  "a failing webhook call doesn't put off the offer about its handler's owner as the screenshots' clock moves",
  () =>
    Effect.gen(function* clockMovesDayByDay() {
      const web = yield* builtWebFolder;
      const dev = yield* startDevServing({ env: SCREEN_COOKOUT_ENV, webFolder: web.folder });
      const { clockUrl, url } = dev;
      const admin = testClient({ env: {}, token: yield* adminSessionOf(dev), url });
      const ada = yield* callingAnUnreachableHandler({ admin, url });
      const oneDay = Effect.promise(() => moveClockForward({ clockUrl, days: ONE_DAY }));
      yield* Effect.replicateEffect(oneDay, QUIET_DAYS, { concurrency: 1, discard: true });
      yield* Effect.repeat(offerTexts(ada), { until: (texts) => texts.length > NONE });
      const offered = yield* offerTexts(admin);

      expect(offered).toStrictEqual(["@ada has had no activity for 30 days. Deactivate them?"]);
    }).pipe(Effect.provide(commandLineServices)),
);
