# WanderStay
Live Demo: [https://your-wonderstay-app.onrender.com](https://wanderstay-d1bk.onrender.com/)

Full-stack property and villa listing web app where users can publish listings, pin locations on a map, upload photos, sign up/sign in, and read or write reviews to verify listing reliability.

## Features
- User authentication (sign up, sign in) with ownership checks on edit and delete actions
- Full CRUD for villas and properties, with cloud image uploads via Cloudinary and location/map support
- Star-rated reviews and comments with author attribution to establish authenticity and reliability
- Mongoose post-delete hook that automatically removes linked reviews when a listing is deleted
- Request validation using Joi schemas for both listings and reviews

## Tech Stack
- **Backend:** Node.js, Express.js, REST APIs
- **Database & ODM:** MongoDB Atlas, Mongoose (schemas, ObjectId refs, middleware hooks)
- **Image Storage:** Cloudinary
- **Validation:** Joi
- **Frontend:** EJS, HTML, CSS , Bootstrap, JavaScript
- **Deployment:** Render

## Key Files
- `models/listing.js` — Listing schema, owner/review references, cascade review cleanup
- `models/review.js` — Review schema (`comment`, `rating` 1-5, `createdAt`, `author`)
- `models/user.js` — User schema with `passport-local-mongoose`
- `schema.js` — Joi schemas for listings and reviews
- `views/layouts/boilerplate.ejs` — Shared layout and stylesheets (`/css/style.css`, `/css/rating.css`)
- `views/listings/show.ejs` — Listing view, owner controls, review form, and review list

## Local Setup
1. `git clone <your-repo-url>`
2. `cd wonderstay`
3. `npm install`
4. Create a `.env` file with your MongoDB Atlas URI, Cloudinary credentials, session secret, and map token
5. `node app.js`
