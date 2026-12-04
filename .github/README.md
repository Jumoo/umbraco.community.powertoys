# Power Toys for Umbraco

[![Umbraco.Community.PowerToys versions](https://releases.jumoo.co.uk/badges/versions/Umbraco.Community.PowerToys.svg)](https://releases.jumoo.co.uk/package.html?name=Umbraco.Community.PowerToys)
[![Umbraco.Community.PowerToys downloads](https://releases.jumoo.co.uk/badges/downloads/Umbraco.Community.PowerToys.svg)](https://www.nuget.org/packages/Umbraco.Community.PowerToys)

[![GitHub license](https://img.shields.io/github/license/jumoo/umbraco.community.powertoys?color=8AB803)](../LICENSE)

A dashboard in the Umbraco Settings section for small, focused admin tools ("power toys"). Each
tool registers itself against a `powerToy` backoffice extension type, so both this package and
other packages can add tools to the same dashboard without touching PowerToys' own code.

<img alt="The Power Toys dashboard in the Umbraco Settings section" src="https://github.com/jumoo/umbraco.community.powertoys/blob/v17/main/docs/screenshots/dashboard.png?raw=true">

## Installation

Add the package to an existing Umbraco website (v17+) from nuget:

`dotnet add package Umbraco.Community.PowerToys`

No configuration is required - a **Power Toys** dashboard appears under the Settings section on
first load. It starts out empty; tools are added by other packages (or later versions of this
one) registering a `powerToy` extension, at which point they show up on the dashboard
automatically with an enable/disable toggle.

## Contributing

Contributions to this package are most welcome! Please read the [Contributing Guidelines](CONTRIBUTING.md).

## Acknowledgments

Built with the community `Umbraco.Community.Templates.PackageStarter` and Umbraco's own
`umbraco-extension` dotnet templates, and follows the repo/CI conventions used across Jumoo's
other Umbraco packages, such as [Xliff.Connector](https://github.com/Jumoo/Xliff.Connector).