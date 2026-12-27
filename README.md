# BabyNet

For little ones and those raising them.

BabyNet is a web application for parents of children aged 0 to 3. Parents of young children have constant questions about nutrition, development and wellbeing, but the answers are scattered across forums, blogs and apps. BabyNet brings them into one place: age-based recipes, parent-to-parent community support, and consultations with real experts.

## What it does

**Recipes** - healthy meal ideas filtered by the child's age and meal type, with ingredients, steps, tips and allergens.

**Community** - a parent-to-parent feed where you can ask questions, reply, like and save posts. Posting can be anonymous, and the anonymity is enforced in the database, not just hidden in the interface.

**Consultations** - book a meeting with an expert through their Calendly calendar, then see and cancel your bookings in the app.

## Tech stack

- **React** with **react-router** for the pages and navigation
- **Supabase** as the backend: authentication, PostgreSQL database with row-level security, file storage, and Edge Functions
- **Calendly** for the experts' availability calendars
- **Tailwind CSS** for styling

## Project structure

```
src/
├─ App.tsx              Routes for every page
├─ pages/               One file per page
├─ components/          Reusable UI: home, community, recipes, consultations
├─ data/                All database queries: auth, community, parentRecipes, consultations
├─ lib/supabase.ts      The single shared Supabase client
└─ utils/               Small helpers, e.g. timeAgo

supabase/
├─ *.sql                Tables, RLS policies and storage buckets
└─ functions/           Edge Function for consultations
```

## Database

Every table links to a user from Supabase Auth:

- `posts`, `comments`, `post_likes`, `saved_posts`
- `recipes`
- `consultations`
- Read-only views: `post_feed`, `comment_feed`, `recipe_feed`
- Storage buckets: `post-images`, `recipe-images`

Row-level security is on for every table: users can only read and change their own rows, and the rules are enforced by the database itself. The views are the public window: anyone can read the feeds, only authors can write.

## Artwork attributions
- Photo by aksinfo7 universe from Pexels: https://www.pexels.com/photo/portrait-of-a-bearded-man-in-casual-attire-37574614/
- Photo by JUAN HIOP from Pexels: https://www.pexels.com/photo/grayscale-photo-of-smiling-woman-11951275/
- Photo by Ernest Flowers from Pexels: https://www.pexels.com/photo/modern-professional-headshot-of-a-smiling-man-40041590/
- Photo by Gabriel Tovar from Pexels: https://www.pexels.com/photo/young-woman-standing-in-front-of-carousel-40070436/
- Photo by İslam Abruev from Pexels: https://www.pexels.com/photo/smiling-woman-in-autumn-leaves-40814354/
- Icon by Custom Icon Design from Icon-Icons: https://icon-icons.com/icon/heart-valentine/76061
- Icon by Carbon Design from Icon-Icons: https://icon-icons.com/icon/image-no/216618

Other artwork is attributed in the code.