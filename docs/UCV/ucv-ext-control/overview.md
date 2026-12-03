
# DevOps Control - Overview

The DevOps Control plug-in provides for integration with a DevOps Control server. This plug-in imports pull requests and commit data from a DevOps Control server and saves them as IBM DevOps Velocity pull requests and commits. Data between the DevOps Control server and the IBM DevOps Velocity server is synchronized every five minutes.

## Compatibility

The table below lists the compatible versions of the DevOps Control plug-in and IBM DevOps Velocity:

| DevOps Velocity Version | DevOps Control Plug-in Versions |
| --- | --- |
| 5.3.1 or later | 1.1.9, 1.1.10 |
| 5.1.9 to 5.3.0 | 1.1.7, 1.1.3, 1.1.1 |

## Versions

IBM DevOps Velocity plug-in images are located in DockerHub. To view available versions, see the [UrbanCode DockerHub](https://hub.docker.com/r/urbancode/ucv-ext-control/tags).

## History

### Version 1.1.10

* **Enhanced pull request data with inline comments**: The Control plug-in now captures and displays inline comments added to pull request reviews, which provides better visibility into review discussions. 

* **Note**: After you upgrade the plug-in to version 1.1.10, you must run a full resynchronization to ensure that the new fields are added to the existing collections.

### Version 1.1.9

* **Enhanced pull request tracking**: The Control integration calculates the lifecycle status of each pull request based on its review and resolution activity. The statuses include OPEN, REQUESTED, RECEIVED, RESOLVED, APPROVED, and MERGED/CLOSED. You can view this information in the Value Stream Map (VSM) to track pull request progress.
* **Expanded pull request data**: Added new fields for the PR collection.

* **Note**: After you upgrade the plug-in to version 1.1.9, you must run a full resynchronization to ensure that the new fields are added to the existing collections.

### Version 1.1.7

* **Technical upgrade**: Upgraded the NPM Wrapper package version to support pod multiplexing feature.
* **Vulnerability fix**: Addressed and resolved Whitesource-reported vulnerabilities.

### Version 1.1.3

* **Bug fix**: Fixed data mismatch issue in DevOps Control pull request records.

### Version 1.1.1

* **Enhancement**: Added teamId and teamspaceId to integration properties for data access control support.

### Version 1.0.5

* **Bug fix**: APIs for retrieving PR comments and event timelines have been re-enabled, restoring functionality for the Pull Request schedule event in the Control Plug-in.

### Version 1.0.4

* **Rebranding**: Name of the plugin is changed from Control to DevOps Control.

### Version 1.0.2

* Initial release
