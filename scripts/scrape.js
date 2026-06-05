const fs = require('fs');
const path = require('path');

async function main() {
  const token = process.env.APIFY_TOKEN;
  const profileUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL;

  if (!token) {
    console.error('Error: APIFY_TOKEN is not defined in the environment.');
    process.exit(1);
  }
  if (!profileUrl) {
    console.error('Error: NEXT_PUBLIC_INSTAGRAM_URL is not defined in the environment.');
    process.exit(1);
  }

  // Extract username from Instagram URL
  // Matches https://www.instagram.com/username/ or https://instagram.com/username?igsh=...
  const usernameMatch = profileUrl.match(/instagram\.com\/([a-zA-Z0-9_\.]+)/);
  if (!usernameMatch) {
    console.error(`Error: Could not parse username from Instagram URL: ${profileUrl}`);
    process.exit(1);
  }
  const username = usernameMatch[1];
  const cleanProfileUrl = `https://www.instagram.com/${username}`;

  console.log(`Scraping Instagram profile for username: "${username}"...`);

  const rawDir = path.join(__dirname, '..', 'data', 'raw');
  if (!fs.existsSync(rawDir)) {
    fs.mkdirSync(rawDir, { recursive: true });
  }

  // 1. Scrape Profile Details
  try {
    const profileResponse = await fetch(
      'https://api.apify.com/v2/acts/apify~instagram-profile-scraper/run-sync-get-dataset-items',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ usernames: [username] }),
      }
    );

    if (!profileResponse.ok) {
      const errText = await profileResponse.text();
      throw new Error(`Profile scraper HTTP error ${profileResponse.status}: ${errText}`);
    }

    const profileData = await profileResponse.json();
    fs.writeFileSync(
      path.join(rawDir, 'profile.json'),
      JSON.stringify(profileData, null, 2)
    );
    console.log('Successfully scraped profile details and saved to data/raw/profile.json');
  } catch (error) {
    console.error('Failed to scrape profile:', error.message);
    process.exit(1);
  }

  // 2. Scrape Posts and Reels
  try {
    console.log('Scraping recent posts and reels (limit 30)...');
    const postsResponse = await fetch(
      'https://api.apify.com/v2/acts/apify~instagram-scraper/run-sync-get-dataset-items',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          directUrls: [cleanProfileUrl],
          resultsType: 'posts',
          resultsLimit: 30,
        }),
      }
    );

    if (!postsResponse.ok) {
      const errText = await postsResponse.text();
      throw new Error(`Instagram scraper HTTP error ${postsResponse.status}: ${errText}`);
    }

    const postsData = await postsResponse.json();
    fs.writeFileSync(
      path.join(rawDir, 'posts.json'),
      JSON.stringify(postsData, null, 2)
    );
    console.log('Successfully scraped posts and saved to data/raw/posts.json');
  } catch (error) {
    console.error('Failed to scrape posts:', error.message);
    process.exit(1);
  }

  console.log('Instagram scrape completed successfully!');
}

main().catch((err) => {
  console.error('Unhandled scraping error:', err);
  process.exit(1);
});
