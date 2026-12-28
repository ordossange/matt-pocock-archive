# How to move to pre-fetched data on ONE

Pre-fetched data is the key for ONE's performance issues. We need to be pre-loading, like in a Gatsby app.

## Use a ?preview flag

We should use a `?preview` flag to pre-load the app in the same old way

## Storing data locally

We should be able to feed the same queries we send to the API to a function, which either fetches back the correct JSON

## Create a Gatsby-like BE implementation that works locally

Feed all the API data into a GraphQL server, which parses it at build time and makes the JSON available to each page.

OR, just use Gatsby...

The trouble is, we don't want to divert too wildly away from the way we're currently operating, because we want the `?preview` flag to still work with the system we currently have. Adding GraphQL is probably out of the question.

Creating hashed JSON files from already-used queries is likely the way to go.

You then create a build script which pulls those queries from the API and saves them as JSON.

Then, you make an async function which can grab those and use them to hydrate the data. When the user visits the page, you check to see if you have JSON that matches that query. If you don't, call the API.

## The DREAM

The dream is for the site to have ALL data it needs, right at the start. That means fetching every piece of data and saving it locally. Then, you can stitch together the data into the correct shape with a script, like we do on the app. AND, like we do on the app, you could use the 'updated_since' flag to only pull the latest stuff.

This means implementing a realm-style database for the website. All load times, except searching or anything dynamic, would be pulled down to nothing.