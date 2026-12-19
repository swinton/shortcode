# Render setup

Both files passed Render CLI v2.36.0 validation (valid true, three services
and one database each) and the published JSON schema on Dec 19, 2026.
See [initial staging results](experiments/2026-12-19-render-staging.md).
Preview creation and cleanup remain unverified.

## Workspace check

Configure [direnv](https://direnv.net/) with its shell hook. From the repo
root, run `cp -n .envrc.example .envrc` and set `SHORTCODE_RENDER_WORKSPACE_ID`
in `.envrc` to the workspace ID confirmed by the operator. Never infer it
from the CLI's current selection. Review the file before running
`direnv allow .` because direnv executes its contents. Git ignores `.envrc`.
Keep the committed example empty and omit IDs from public output.

Before **each Render change**, including syncs, deploys, rollbacks and
cleanup, run this check with jq installed. In a shell without the hook,
run `direnv exec . bash` first so the whole pipeline sees the variable.

```sh
render workspace current -o json |
  jq -e 'env.SHORTCODE_RENDER_WORKSPACE_ID as $expected |
    ($expected != null and $expected != "" and .id == $expected)'
```

Proceed only if the check prints `true` and exits successfully. Stop on
missing configuration or any error. Inspect the inventory privately with
`render services --include-previews -o json`.
Match existing target IDs against the workspace inventory and verify
the Shortcode project and environment. For new resources, check the
destination and proposed names. In Dashboard, independently confirm the
selected workspace ID and target before applying changes. Stop on a
mismatch, failed lookup or uncertain ownership. Never rely on a name alone.

To deliberately select the intended workspace, run
`render workspace set "${SHORTCODE_RENDER_WORKSPACE_ID:?Set the expected workspace ID}"`,
then repeat the check and inspect the inventory.
For an isolated CLI session, optionally set
`export RENDER_CLI_CONFIG_DIR="$HOME/.render-shortcode"` before login
and selection. This [separates saved CLI state](https://render.com/docs/cli-reference)
from other projects. It does not restrict credential permissions or prevent
workspace switches. Passing this check grants no spending approval.

## Cost gate

Confirm workspace, GitHub installation access to swinton/shortcode, billing
permission and quote before Apply. [Preview environments](https://render.com/docs/preview-environments)
require Pro or higher. Estimate per environment per month in USD using
[compute rates](https://render.com/articles/render-vs-aws-amplify-pricing-the-cost-of-an-always-on-worker),
[database pricing](https://render.com/hosting/postgresql) and
[cron billing](https://render.com/docs/cronjobs) is 7 web + 7 worker +
6 Postgres + 0.30 for 1 GB + at least 1 cron = 21.30 minimum.
Two persistent stacks start at 42.60 plus workspace (25 for new Pro),
usage and overages. Budget about 0.68 per preview day plus cron
(check minimum billing for short previews), builds and bandwidth.
For opt-in set staging previews.generation to manual and put
`[render preview]` in PR titles. Review trust before running PR code.

## Web service names

| Environment | Blueprint web service | Preferred hostname (unconfirmed) |
| --- | --- | --- |
| Staging | `shortcode-staging` | `shortcode-staging.onrender.com` |
| Production | `shortcode` | `shortcode.onrender.com` |

Render [incorporates the service name into the subdomain](https://render.com/docs/web-services).
On Dec 19, 2026, validation returned resource names without assigned URLs.
We found no documented pre-creation hostname lookup in the [public API](https://render.com/docs/api).
Public HEAD requests to both preferred names and `shortcode-lab.onrender.com`
returned 404 with `x-render-routing: no-server`. This neither confirms
availability nor reserves a name.

If the preferred production name is unavailable before creation, propose
`shortcode-lab` for operator review. Confirm the choice before editing the
Blueprint and repeat validation. If Render assigns an unexpected URL after
creation, pause for review. Do not recreate a service to try another name.

## First sync

1. Publish this baseline on main. Complete the [workspace check](#workspace-check).
   If credentials expire, run `render login` and repeat the check.
   Verify the four resource names for each plan.
   ```sh
   render blueprints validate render.yaml --workspace "${SHORTCODE_RENDER_WORKSPACE_ID:?}" -o json
   render blueprints validate render.production.yaml --workspace "${SHORTCODE_RENDER_WORKSPACE_ID:?}" -o json
   ```
2. In Dashboard create project Shortcode with staging and production
   environments. New → Blueprint → connect swinton/shortcode, branch main,
   name shortcode-staging, path render.yaml. Select staging if offered,
   otherwise move all four resources there via Dashboard after sync.
   Review region, prices, names and private DB access before Apply.
   Resolve name conflicts in YAML including database references first.
   Repeat after staging passes with shortcode-production,
   render.production.yaml and production. Separate syncs avoid previewing
   production and duplicate a small amount of configuration.
3. For each stack, copy the assigned HTTPS origin from the web service in
   Dashboard. Record it alongside workspace, environment, service ID and
   revision in the [experiment record](experiments/template.md). Match
   the origin to that service ID and verify `/healthz` and `/status` without
   credentials. Require the expected environment and web SHA before sharing
   links, setting `BASE_URL`, sending tokens or running probes. Never build
   a target URL from the preferred names above.
4. Each service builds with npm ci using .node-version. Web runs
   npm run migrate && npm run bootstrap before npm start. Worker runs
   npm run worker and retries initialization. Cron runs npm run cron
   every minute UTC with bounded retries (check next tick after startup
   errors). All use their own stack's internal DATABASE_URL and APP_ENV
   (preview override on staging). Web uses Render PORT and generated
   LAB_TOKEN. Retrieve it privately from that web service's Environment
   tab. Verify distinct credentials, DB IDs and internal connection targets.
   Empty DB allowlists disable external connections. Check /healthz,
   both pools at 500 available and zero issued on fresh DBs, then use
   [release gates](release.md). Check service Events and Logs in Dashboard.
5. Check Auto-Deploy is Off for all persistent services including cron.
   Inspect Blueprint Auto Sync separately. Disable production auto sync
   and manually review any infrastructure diff before sync. Keep staging
   YAML unchanged during release experiments. Config syncs can initiate
   builds independently of code deploys. Cron executions continue on
   schedule. Verify actual deployed revisions and preview updates with
   autoDeployTrigger off. Record any deviation and halt promotion.
6. Only staging enables automatic previews. No service pins a branch.
   Check PR deployment links, new resource IDs, PR revision after a second
   push, fresh pools before traffic and scheduled refill. Merge/close
   should remove all four. Confirm in Dashboard and services list, inspect
   billing and remove any orphan preview via Dashboard after checking IDs.

## Isolation gate

Pause other traffic with pools above low. Substitute staging and production
URLs. Repeat with preview as A and each persistent stack as B.

```sh
curl -fsS "$A/namespaces"
curl -fsS "$B/namespaces" > /tmp/shortcode-before
curl -fsS -X POST -H "Authorization: Bearer $LAB_TOKEN" "$A/namespaces/demo/codes"
curl -fsS "$A/namespaces"
curl -fsS "$B/namespaces" > /tmp/shortcode-after
diff /tmp/shortcode-before /tmp/shortcode-after
```

Use A's token. Require exactly one additional issued demo code on A and
empty diff on B. Repeat reversed. Stop on any error or unexpected change.
