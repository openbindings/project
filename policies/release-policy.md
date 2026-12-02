# Release policy

## Component releases

Every component repository remains trunk-and-tags and independently versioned.
Its own release workflow is the authority for building and publishing its
artifacts. The website remains an independently deployed publication surface.

This repository never publishes component artifacts and never requires an
unrelated component to release.

Examples:

- an `ob` bug fix can release without a specification or SDK release;
- an SDK fix can publish without a CLI release;
- an editorial specification patch can publish without republishing the SDK;
- the website can deploy without a component release.
