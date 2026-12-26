# e2e: a run waits for `shutdownTimeout` in a container without an init process

One test passes in a few hundred milliseconds, then `e2e run` waits 10 more seconds before it exits.

The [repro workflow](.github/workflows/repro.yml) runs the same project twice in `node:24`. The second job adds `--init`, so orphaned processes are reaped. Compare the `Duration` line of the `npm test` steps.

To run it locally, start the container the way GitHub Actions does:

```sh
docker run -d --name repro -v "$PWD:/app" -w /app --entrypoint tail node:24 -f /dev/null
docker exec repro sh -c 'npm ci && npx e2e-web install chromium --with-deps && npm test'
```

Add `--init` to `docker run` and the wait is gone.
