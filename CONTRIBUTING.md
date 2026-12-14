# Contributing to Getting-Started

Thanks for considering a contribution. This repository collects examples and
templates for Open Horizon services. For project background, Management Hub
setup, and edge-node registration, see the [README](README.md) and the
[Open Horizon documentation](https://open-horizon.github.io/docs/). The
contributing process used by the wider Open Horizon project is described in
[open-horizon/.github/CONTRIBUTING.md](https://github.com/open-horizon/.github/blob/master/CONTRIBUTING.md).

## Before you start

1. Search the issue list first. If your change is not covered, open an issue
   before writing code so maintainers can confirm scope — particularly for a
   new service, where the README describes requesting a new service
   repository via the Matrix `#open-horizon-examples` room with the
   `#new-edge-service` tag.
2. Keep each pull request focused on a single issue, or a single clearly
   linked set of documentation/template changes.

## Issues

- Give every issue a descriptive title.
- Include the context a maintainer needs to evaluate the request: affected
  service or file, expected vs. actual behaviour, and relevant versions
  (service version, Horizon agent version, architecture).

## Pull requests

- Use a descriptive title that includes the issue number, for example
  `docs: add contributing guide (#17)`.
- Link the issue in the body (`Fixes #N` only when the PR fully closes it,
  otherwise `Refs #N`), summarise what changed, and list the exact test
  commands you ran and their results. Say explicitly when a test could not
  run and why (for example, no Management Hub available).
- Sign every commit with a Developer Certificate of Origin line, as the
  pull request template requests:

      Signed-off-by: Your Name <your-email@example.org>

## Service conventions

Follow the structure already documented in the README and shown by the
[web-helloworld-python](https://github.com/open-horizon-services/web-helloworld-python)
example: a `service.json` definition publishable to a Management Hub, a
`Makefile` with the standard targets (`build`, `run`, `stop`, `test`,
`push`, `publish`, `clean`, `agent-run`, `agent-stop`), a `Dockerfile`, and
a `README.md` covering prerequisites and usage. For a top-level service
designed to be used as a deployment pattern or policy, also provide the
pattern/deployment-policy files described in the README (`pattern.json`,
`publish-pattern`, `publish-service`, `register-pattern` targets).

Do not commit credentials, exchange passwords, or registry secrets. Use
environment-variable placeholders (for example `$HZN_ORG_ID`) in the
service and policy JSON files, as the existing templates do.

## Documentation checklist by repository type

Every contribution in the `open-horizon-services` organisation should carry
documentation appropriate to its type:

- `service-*` microservice: README with prerequisites, how to build/run/test
  locally, how to publish, and the service definition files listed above.
- Deployment pattern/policy service (capitalised name, e.g. the proposed
  `Achatina` example): README plus `service.json` and `pattern.json`, with
  the pattern-specific Makefile targets from the README.
- `utility-*` or tooling repository: README stating what the utility does,
  its inputs/outputs, and how to build and run it.
- Documentation/template-only change: state in the README or contributing
  guide which files a contributor should copy or edit, and link the issue
  the change addresses.

If your change adds a new repository type or service shape, update this
checklist (and the README, if the process itself changed) in the same pull
request.
