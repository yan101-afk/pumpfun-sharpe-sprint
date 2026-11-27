// This file is the entrypoint for the Steady Sniper submission.
// It connects the strategy module to the vendored SDK runner.
// The runner supplies the market events and executes the paper fills.
// Keeping the wiring here leaves the strategy itself free of harness concerns.
// The entrypoint takes no arguments beyond what the runner provides.
// Steady Sniper: a Sharpe-first paper bot for make.fun's Pump.fun Sharpe Sprint.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the SDK shim is the
// kit's sdk/ts/makefun-bot.ts, vendored byte for byte.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
