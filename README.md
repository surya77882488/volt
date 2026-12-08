# VOLT — Electronics & Everyday Essentials

VOLT is a responsive React storefront demo with 68 sample listings across 11 departments: Computing, Audio, Wearables, Phones & Tablets, Cameras, Gaming, Accessories, Footwear, Clothing, Home & Living, and Personal Care.

## Features

- Search product names, descriptions, highlights, specifications, and SKUs.
- Filter by department and sort by price.
- Open product details, review specifications, and select size or colour where applicable.
- Save products to a wishlist and manage variant-aware cart items.
- Complete a simulated checkout and view an order confirmation.
- Browse on mobile or desktop with local product photos and responsive layouts.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; run the project linter with `npm run lint`.

## Demo limitations

This is a front-end demonstration, not a production commerce service. Product descriptions, prices, configurations, and availability are sample data; photos are illustrative. Cart, wishlist, and a sample receipt are stored in the browser. Checkout does not process payments, reserve inventory, or arrange shipping, and customer delivery details are not retained after the page is refreshed.

Product photos are sourced from Unsplash; see the [Unsplash license](https://unsplash.com/license).
