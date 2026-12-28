## Mono-repo architecture

We should move one-app into the same repository as one-web. Same with one-app-lite. They should all be packages in a lerna repo.

### Sharing primitives

This means we'd be able to share the primitives discussed above. `withHooks`, `withResource`, `useWatchForTruthy` etc could all be in a package which is imported everywhere, so we have a standardised set of tools with which to interact with the API and build business logic.

What I *don't* think we should do is build a component library that we reuse across platforms. It seems sketchy sharing visual components between web and native, since both demand slightly different user experiences.

However, the API is static between both, and hooks give us an awesome way to get away from both Flux and recompose.

#### Typescript

A quick note to say that the simplest and most effective way to create this 'primitives' package would be to build it in TS. TS offers a great build experience (literally just watching the package and building it), gives you autocomplete in VSCode when you use it in other files, and would offer more security that the code was built well. I have also written all of these hooks in TS before, so it would be easier for me.

### API Interaction

We should also try as hard as possible to auto-generate code based on the API. This should belong the package with the primitives above. This autogeneration would be able to auto-generate types, so that we could get autocomplete from API fields, and fixtures, so that we can unit test views in one-app and one-web.

### Unit testing

Once the primitives are packaged in their own library and unit tested, we should consider unit testing the views. One type of standardised test would be to pass the view its corresponding fixture and ensure that it renders. Since the API fixtures will be auto-generated, this will ensure that any change in the API, or incorrect usage of the API, will be caught by the CI.

We should not use snapshot testing, and we should not use enzyme. Ideally, we should use @testing-library/react and react-hooks-testing-library.