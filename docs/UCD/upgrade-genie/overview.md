# Overview

Upgrade Genie is a command-line utility that checks operating system and Java compatibility for a DevOps Deploy server, and Java compatibility for agents connected to a DevOps Deploy server.

The utility includes these commands.

* `check-server` — checks the operating system and Java runtime on the host where the command is run, and reads the installed DevOps Deploy server version from the specified installation path.
* `check-agent` — connects to a DevOps Deploy server and checks the Java runtime properties of its agents.

## Compatibility

Upgrade Genie requires Java 11 or later.

The compatibility matrices included with the current source contain target data for DevOps Deploy versions 8.0.0, 8.0.1, 8.1.0, 8.1.1, 8.1.2, 8.2.0, 8.2.1, 8.2.2 and 8.3.0. The server and agent checks use their respective matrices.


## Installation

Download the distribution archive from [Downloads](downloads.md) page:

It downloads `upgrade-genie-1.0.<build_id>.zip`. Extract the archive and run the launcher from its `bin` directory. See [Usage](usage.md) for platform-specific examples.


## History

### Version 1.0

Initial release.
