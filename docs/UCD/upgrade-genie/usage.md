# Usage

Upgrade Genie provides command-line checks for a DevOps Deploy server and its connected agents.

## Commands

| Command | Description |
| --- | --- |
| `check-server` | Check server-host operating system and Java compatibility against a target upgrade version. |
| `check-agent` | Check Java compatibility for agents connected to a DevOps Deploy server. |

Use `--help` to display available commands and options:

```sh
upgrade-genie --help
upgrade-genie check-server --help
upgrade-genie check-agent --help
```

## Checking a server

Run the command on the DevOps Deploy server host whose operating system and Java runtime you want to check. Provide the path to the DevOps Deploy server installation and the target upgrade version. In case of DevOps Dploy in a High Availability setup with multiple servers, the tool should be run on each DevOps Deploy server host which is part of the cluster to check its compatibility.

```sh
upgrade-genie check-server --installed-server-path <server-installation-path> --target-upgrade-version <version>
```

For example:

```sh
upgrade-genie check-server --installed-server-path /opt/ibm-ucd/server --target-upgrade-version 8.2.2
```

The target version must be in `v.r.m` or `v.r.m.f` format and must be supported by the tool. The command reports detected operating system and Java details, compatibility results, and exits with a nonzero status if a check fails.


## Checking agents

Provide the base URL and credentials for the DevOps Deploy server, along with the target upgrade version:

```sh
upgrade-genie check-agent --deploy-server-url <url> --user <user> --password <password> --target-upgrade-version <version>
```

For example:

```sh
upgrade-genie check-agent --deploy-server-url https://deploy.example.com:8443 --user <user> --password <password> --target-upgrade-version 8.2.2
```

The command reports Java vendor, runtime name, and version compatibility for each agent. It exits with status `0` only when all checked agents are compatible.


## Running the distribution

After extracting the ZIP archive, run the launcher from its `bin` directory.

On Linux or UNIX:

```sh
cd upgrade-genie-1.0/bin
./upgrade-genie --help
```

On Windows:

```bat
upgrade-genie-1.0\bin\upgrade-genie.bat --help
```
