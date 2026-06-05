const fs = require('fs');
const path = require('path');

function checkFileExists(relPath) {
  const fullPath = path.join(__dirname, '..', 'public', relPath);
  return fs.existsSync(fullPath) && fs.statSync(fullPath).size > 0;
}

async function main() {
  const rootDir = path.join(__dirname, '..');
  const profilePath = path.join(rootDir, 'data', 'raw', 'profile.json');
  const postsPath = path.join(rootDir, 'data', 'raw', 'posts.json');
  const outputPath = path.join(rootDir, 'src', 'config', 'scraped-data.ts');

  if (!fs.existsSync(profilePath)) {
    console.error('profile.json does not exist. Cannot process.');
    process.exit(1);
  }

  const profileRaw = JSON.parse(fs.readFileSync(profilePath, 'utf8'))[0];
  let postsRaw = [];
  if (fs.existsSync(postsPath)) {
    postsRaw = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
  } else if (profileRaw.latestPosts) {
    postsRaw = profileRaw.latestPosts;
  }

  // Format profile info
  const profilePicLocal = '/photos/profile_pic.jpg';
  const profilePicExists = checkFileExists(profilePicLocal);

  const profile = {
    fullName: profileRaw.fullName || 'Priyanka Ghule',
    username: profileRaw.username || 'priyankaghulemakeupstudio',
    biography: profileRaw.biography || '',
    followersCount: profileRaw.followersCount || 0,
    postsCount: profileRaw.postsCount || 0,
    profilePicUrl: profilePicExists ? profilePicLocal : (profileRaw.profilePicUrlHD || profileRaw.profilePicUrl),
  };

  // Format posts
  const posts = postsRaw.map((post, i) => {
    const shortCode = post.shortCode || post.id || `post_${i}`;
    
    // Check local media files
    const localPhotoRel = `/photos/${shortCode}.jpg`;
    const photoExists = checkFileExists(localPhotoRel);
    
    const localVideoRel = `/videos/${shortCode}.mp4`;
    const videoExists = checkFileExists(localVideoRel);

    const childPosts = [];
    if (post.childPosts && post.childPosts.length > 0) {
      post.childPosts.forEach((child, j) => {
        const localChildPhotoRel = `/photos/${shortCode}_${j}.jpg`;
        if (checkFileExists(localChildPhotoRel)) {
          childPosts.push({
            displayUrl: localChildPhotoRel,
            type: 'Image',
          });
        } else if (child.displayUrl) {
          childPosts.push({
            displayUrl: child.displayUrl,
            type: 'Image',
          });
        }
      });
    }

    return {
      id: post.id || shortCode,
      shortCode,
      caption: post.caption || '',
      type: post.type || 'Image',
      likesCount: post.likesCount || 0,
      commentsCount: post.commentsCount || 0,
      timestamp: post.timestamp || new Date().toISOString(),
      displayUrl: photoExists ? localPhotoRel : (post.displayUrl || null),
      videoUrl: videoExists ? localVideoRel : (post.videoUrl || null),
      locationName: post.locationName || null,
      childPosts: childPosts,
      instagramUrl: post.url || `https://www.instagram.com/p/${shortCode}/`,
    };
  });

  // Write TS file
  const tsContent = `// Automatically generated from Instagram scrape data. Do not edit manually.

export interface ScrapedProfile {
  fullName: string;
  username: string;
  biography: string;
  followersCount: number;
  postsCount: number;
  profilePicUrl: string;
}

export interface ScrapedPost {
  id: string;
  shortCode: string;
  caption: string;
  type: string;
  likesCount: number;
  commentsCount: number;
  timestamp: string;
  displayUrl: string | null;
  videoUrl: string | null;
  locationName: string | null;
  childPosts: { displayUrl: string; type: string }[];
  instagramUrl: string;
}

export const scrapedProfile: ScrapedProfile = ${JSON.stringify(profile, null, 2)};

export const scrapedPosts: ScrapedPost[] = ${JSON.stringify(posts, null, 2)};
`;

  fs.writeFileSync(outputPath, tsContent);
  console.log(`Processed data saved to ${outputPath}`);
}

main().catch((err) => {
  console.error('Processing error:', err);
  process.exit(1);
});
