# Maven Attribution for Google Tag Manager

This repository contains Maven Data's web tag template for the Google Tag Manager Community Template Gallery.

The tag loads Maven Attribution v4 only after Google Consent Mode grants `analytics_storage`. It maps consent as follows:

- Maven analytics: `analytics_storage`
- Maven marketing: `ad_storage` and `ad_user_data`

Revoking analytics consent calls `MavenAttributionV4.setConsent()` with denied consent, which stops collection and clears Maven-owned attribution state. The template does not read arbitrary `dataLayer` events; Maven's shared web runtime owns page, navigation, form, and link behavior.

## Configure

1. Create a GTM installation in Maven and copy its `ati_…` installation ID.
2. Import `template.tpl`, or install the template from the Community Template Gallery after approval.
3. Create a Maven Attribution tag and enter the installation ID.
4. Confirm that your container sets Consent Mode defaults before this tag runs. Unset Google consent is interpreted as granted, so this confirmation is required.
5. Fire the tag on **Consent Initialization – All Pages**.
6. Remove any older Maven script, custom HTML tag, or duplicate Maven installation.
7. Validate denied, granted, revoked, and regranted consent in GTM Preview and Tag Assistant.

The only injected URL is:

```text
https://api.mavendata.ai/api/attribution/v2/loader.js?installation=ati_…
```

## Tests

Sandbox tests are embedded in the `___TESTS___` section of `template.tpl`. Import the template into GTM's Template Editor and choose **Tests → Run Tests**. A Node contract test also verifies the exported template's fields, code, URL, consent types, permissions, and test scenarios:

```bash
node --test test/template-contract.test.mjs
```

## Gallery submission

See [GALLERY_SUBMISSION.md](GALLERY_SUBMISSION.md). If `template.tpl` changes during review, the release owner must add a new `metadata.yaml` version entry pointing to that reviewed commit. Merge to `main`, validate the template in GTM Preview and Tag Assistant, and submit the repository URL in the Community Template Gallery.

## Support

Open an issue in this repository or visit [Maven Data](https://mavendata.ai).
