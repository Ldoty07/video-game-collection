This app allows users to browse a list of video games and their reviews. Users can add, edit, and delete games, but they must have an account and be logged in to make changes or write reviews.

Technology stack:  
Vite  
React  
Postgres Supabase database

Features:  
Login  
Sign up  
Browse games  
View reviews  
Add games  
Write reviews  
Edit games  
Delete games  
Search for games  

Setup and Installation for running locally

First, download all the raw files from the repo. Open the folder they were downloaded to, create a new file called .env.local and paste this into it:  
VITE_SUPABASE_URL=https://qahefzpumrglvaxqnshe.supabase.co  
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_9eIPxk8MGh5zDOxXPZ3yng_7JYhCG7r  

Now, open command prompt, navigate to the folder they were downloaded to, and run these commands:  
npm install  
npm install @supabase/supabase-js  
npm run dev  

This should create a link that takes you to the local app. It should look something like this: http://localhost:5173/
