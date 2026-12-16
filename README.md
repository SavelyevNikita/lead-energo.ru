# LeadEnergo

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Deploying to GitHub Pages

The site is published at [lead-energo.ru](https://lead-energo.ru) by the `Deploy to GitHub Pages` workflow (`.github/workflows/deploy.yml`) on every push to `master`.

One-time setup in the GitHub repository:

1. In **Settings → Pages**, set _Source_ to _GitHub Actions_.
2. In **Settings → Pages**, enter `lead-energo.ru` under _Custom domain_ and save. A `CNAME` file is not needed: GitHub ignores it for deployments made with GitHub Actions.
3. At your DNS provider, point the apex domain (`@`) at GitHub Pages:

   | Type              | Value                                                                                      |
   | ----------------- | ------------------------------------------------------------------------------------------ |
   | `A`               | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`                 |
   | `AAAA` (optional) | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |

4. Once the TLS certificate has been issued (this can take up to 24 hours), enable _Enforce HTTPS_.

GitHub also recommends verifying the domain in your account (**Settings → Pages → Add a domain**) to protect it from being taken over by another GitHub user.

GitHub Pages has no fallback to `index.html` for unknown paths, so once the app has routes other than `/`, the workflow has to copy `index.html` to `404.html` in the build output.

See [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) in the GitHub documentation.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
