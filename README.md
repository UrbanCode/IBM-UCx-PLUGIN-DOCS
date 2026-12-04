# Intro to IBM DevOps Products Plug-In Documentation

This repository holds the IBM DevOps products plugin documentation. The static site is generated using [VitePress](https://vitepress.dev/).

## Prerequisite for build

* Git
* Nodejs

## Steps to build

* Clone the repository locally using `git clone` command

```shell
  git clone <repo-url>
```

* Change directory to `IBM-UCx-PLUGIN-DOCS`

```shell
  cd IBM-UCx-PLUGIN-DOCS
```

* Install and resolve dependencies for the project using below `npm` command

```shell
   npm ci
```

* To host the project locally, run in developer mode

```shell
   npm run docs:dev
```

* To build the project run below build command.

```shell
   npm run docs:build
```

## Search scope

Selecting a product from the Product menu opens its documentation and scopes local
search to that product: DevOps Build (`UCB/`), DevOps Deploy (`UCD/`), DevOps Release
(`UCR/`), or DevOps Velocity (`UCV/`). The scope follows the current page, including
direct links to plugin documentation. Search on the homepage and other pages
outside these product directories includes all products.

The Product dropdown label displays the current product on desktop and mobile,
and returns to "Product" on pages outside the product directories.

## Terms and Conditions

**Please read the Terms and Conditions documents before downloading.**

* [Terms and Conditions Textual Form](docs/ibm-plugins-terms-and-conditions.txt)
* [General Terms and Conditions](docs/UrbanCode_General_Plugin_Terms_and_Conditions.md)
* [IBM DevOps Deploy Plugins Terms and Conditions](docs/UrbanCode_Deploy_Plugin_Terms_and_Conditions.md)

## Documentation Link

### [Homepage](https://urbancode.github.io/IBM-UCx-PLUGIN-DOCS/)
### [IBM DevOps Build Plugins](https://urbancode.github.io/IBM-UCx-PLUGIN-DOCS/UCB/)
### [IBM DevOps Deploy Plugins](https://urbancode.github.io/IBM-UCx-PLUGIN-DOCS/UCD/)
### [IBM DevOps Release Plugins](https://urbancode.github.io/IBM-UCx-PLUGIN-DOCS/UCR/)
### [IBM DevOps Velocity Plugins](https://urbancode.github.io/IBM-UCx-PLUGIN-DOCS/UCV/)
