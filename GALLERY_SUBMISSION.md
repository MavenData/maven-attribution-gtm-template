# Community Template Gallery submission

1. Import `template.tpl` into a GTM web container.
2. Confirm the Community Template Gallery Terms of Service in the Template Editor.
3. Run every embedded sandbox test.
4. Validate denied, granted, revoked, and regranted consent in GTM Preview and Tag Assistant.
5. Confirm the tag uses **Consent Initialization – All Pages** and that Consent Mode defaults run first.
6. Confirm `metadata.yaml` points at the full reviewed commit SHA containing the release `template.tpl`.
7. Merge the release to `main`; Gallery resources must be on the default branch.
8. Visit <https://tagmanager.google.com/gallery>, choose **Submit Template**, and submit `https://github.com/MavenData/maven-attribution-gtm-template`.

Do not submit until the Maven v4 loader is production-ready and the release owner has completed GTM Preview and Tag Assistant acceptance.
