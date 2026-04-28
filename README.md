# UX dizajn pre Bazar na Hiking.sk

React prototype of a redesigned bazar flow for Hiking.sk. The project focuses on browsing outdoor equipment ads and creating a new advertisement through a guided multi-step interface.

The application is a frontend-only prototype. It uses predefined sample products, React state, and browser `localStorage` instead of a backend API.

## Features

- Marketplace-style main page with product listings
- Search by product title or description
- Filtering by category, price range, and country
- Product detail page with contact form
- Multi-step "add advertisement" flow:
  - category and condition selection
  - photo upload with drag-and-drop support
  - product detail form
  - advertisement preview
  - approval confirmation screen
- Shared form state through React Context
- Created ads are added to the product list after confirmation
- Product list persistence through `localStorage`
- Responsive sidebar menu for filters/categories

## User Flow

```text
Home page
  -> Add advertisement
  -> Choose category and condition
  -> Upload photos
  -> Fill in product details
  -> Preview advertisement
  -> Submit for approval
  -> Return to home page
```

## Project Structure

```text
.
+-- README.md
`-- react-frontend
    |-- package.json
    |-- package-lock.json
    |-- public
    |   `-- index.html
    `-- src
        |-- App.js
        |-- FormContext.js
        |-- index.js
        |-- images
        `-- pages
```

## Main Routes

- `/` - main bazar page with listings and filters
- `/vyber_kategorie` - category and condition selection
- `/nahraj_fotky` - photo upload step
- `/podrobnosti` - product details form
- `/ukazka` - advertisement preview
- `/schvalenie` - approval information screen
- `/inzerat/:id` - product detail page

## Requirements

- Node.js
- npm

The frontend was created with Create React App and uses:

- React
- React DOM
- React Router DOM
- React Scripts

## Installation

From the repository root:

```bash
cd react-frontend
npm install
```

## Running the Application

Start the development server:

```bash
npm start
```

Open the app in the browser:

```text
http://localhost:3000
```

## Available Scripts

Run the development server:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

Run tests in watch mode:

```bash
npm test
```

## Implementation Notes

Application state is managed in `src/FormContext.js`.

- `formData` stores the current advertisement being created.
- `products` stores the bazar listings.
- Initial sample products are defined directly in the context.
- Products are saved to browser `localStorage`.
- Uploaded images are represented with temporary object URLs created in the browser.

There is no backend service, authentication, database, or real approval process in this prototype.

## Author

Jozef Belusak
