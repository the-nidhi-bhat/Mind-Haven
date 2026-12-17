# Recovery

The original site is preserved at c16c2a0f44256d95e80ea253c7c9ae68f2c2ee53 on backup/pre-migration-c16c2a0. Run `git fetch origin` and `git worktree add --detach ../Mind-Haven-original c16c2a0f44256d95e80ea253c7c9ae68f2c2ee53`. Serve that directory with `python -m http.server 8151 --bind 127.0.0.1`. Use a separate browser profile to avoid legacy logout deleting local records. Browser storage depends on origin and is outside Git.

Validate a preview before promoting. Record the current production deployment ID first. If verification fails after promotion, open the correct Vercel project, select Deployments, locate the recorded healthy production deployment and choose Instant Rollback from its menu. Confirm the domain, guest flow and chat again. Revert the migration merge via a reviewed revert PR before resuming production builds. Never reset shared history.
