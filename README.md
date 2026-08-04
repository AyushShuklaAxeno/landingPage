# Threadline

Simple responsive clothing store website built with plain HTML, CSS, and vanilla JavaScript.

## Project Overview

This project is a multi-page landing site for an imaginary clothing store. It includes:

- Home page
- Products page
- Contact page
- 404 page

## Features

- Responsive navigation
- Dark and light theme with `localStorage`
- Contact form validation
- Product search, filtering, sorting, and API rendering
- Semantic HTML
- Basic accessibility support

## Folder Structure

```text
/
  index.html
  products.html
  contact.html
  404.html
  styles.css
  js/
    main.js
    products.js
    contact.js
  robots.txt
  sitemap.xml
```

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## Setup Instructions

1. Open the project in a code editor.
2. Run it with a local server.
3. Open `index.html` in the browser through the server.

Note: the products page fetches the live API endpoint `https://api.escuelajs.co/api/v1/products` and falls back to local sample data if the request fails.

## Lighthouse Scores

Not measured in this workspace.

Run Lighthouse after deployment and update this section with the final scores.

## Accessibility Considerations

- Skip link for keyboard users
- Proper heading structure
- Button and form labels
- `aria-live` output for form feedback
- Theme and navigation controls are keyboard accessible

## Performance Optimizations

- Small dependency-free codebase
- Simple CSS and JavaScript
- Local JSON file instead of a large API response
- Minimal layout complexity

## Known Limitations

- Product images are simple placeholders
- Contact form does not submit to a real backend
- Lighthouse report screenshots are not generated in this workspace

## Future Improvements

- Connect the forms to a real API
- Add real product images
- Add pagination for products
- Add server-side validation

## Live Deployment Link

Add the GitHub Pages URL here after deployment.