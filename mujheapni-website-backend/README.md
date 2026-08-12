# Portfolio Website with React and Backend

Ye repository Ayush Dwivedi ke portfolio website ka backend aur React frontend setup karta hai.

## Project Structure

- `backend/` - Node.js + Express backend
- `frontend/` - React frontend with Vite

## Features

- React frontend portfolio layout
- Express backend API for portfolio data aur contact form
- Vite proxy setup for frontend development
- Production-ready build with backend static hosting

## Kaise chalayein

1. Root folder mein install karein:

```bash
npm install
```

2. Development mode mein backend aur frontend dono chalane ke liye:

```bash
npm run dev
```

3. Production build banane ke liye:

```bash
npm run build
```

4. Production server run karne ke liye:

```bash
npm start
```

## Deployment

Aap is project ko kisi bhi node-friendly platform par deploy kar sakte hain, jaise Render, Railway, Heroku, ya Vercel (backend ke liye custom server configuration ke saath).

Server production mode mein frontend build files ko serve karega.

### Deployment configuration included

- `Procfile` - Heroku ke liye `web: npm start`
- `render.yaml` - Render ke liye simple web service configuration

### Heroku par deploy karne ke steps

1. Heroku CLI install karein aur login karein:

```bash
heroku login
```

2. Heroku app banayein:

```bash
heroku create
```

3. Git branch push karein (agar aapki branch `main` ho):

```bash
git push heroku main
```

4. App open karein:

```bash
heroku open
```

Heroku automatically `npm install` karega aur `heroku-postbuild` script chalakar frontend build karega.

### Render par deploy karne ke steps

1. Render par login karein aur naya Web Service banayein.
2. GitHub repo connect karein, fir branch select karein.
3. Build command set karein:

```bash
npm install && npm run build
```

4. Start command set karein:

```bash
npm start
```

5. Deploy karein.

## Database-backed contact form

Contact form submissions ab backend mein JSON file `backend/data/contactMessages.json` mein save hoti hain.

## Important Endpoints

- `GET /api/portfolio` - Portfolio data load karega
- `POST /api/contact` - Contact form submissions receive karega aur backend mein save karega

## Notes

Agar aap chahen, toh main aur bhi features add kar sakta hoon jaise email integration, admin dashboard, ya project details page.