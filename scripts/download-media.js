const fs = require('fs');
const path = require('path');

// Disable TLS verification for environment workarounds
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

async function downloadFile(url, destPath) {
  if (!url) return false;

  // Ensure parent dir exists
  const dir = path.dirname(destPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Skip if already exists
  if (fs.existsSync(destPath)) {
    const stats = fs.statSync(destPath);
    if (stats.size > 0) {
      console.log(`Already exists: ${path.basename(destPath)}`);
      return true;
    }
  }

  const tempPath = destPath + '.tmp';
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.instagram.com/',
      },
    });

    if (!res.ok) {
      throw new Error(`HTTP error ${res.status}`);
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(tempPath, buffer);
    fs.renameSync(tempPath, destPath);
    return true;
  } catch (error) {
    if (fs.existsSync(tempPath)) {
      try { fs.unlinkSync(tempPath); } catch (_) {}
    }
    console.error(`FAIL: ${url} -> ${path.basename(destPath)}: ${error.message}`);
    return false;
  }
}

async function main() {
  const rootDir = path.join(__dirname, '..');
  const rawDir = path.join(rootDir, 'data', 'raw');
  const photosDir = path.join(rootDir, 'public', 'photos');
  const videosDir = path.join(rootDir, 'public', 'videos');

  const profilePath = path.join(rawDir, 'profile.json');
  const postsPath = path.join(rawDir, 'posts.json');

  if (!fs.existsSync(profilePath)) {
    console.error('profile.json does not exist. Run scrape first.');
    process.exit(1);
  }

  const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'))[0];
  let posts = [];
  if (fs.existsSync(postsPath)) {
    posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
  } else if (profile.latestPosts) {
    posts = profile.latestPosts;
  }

  console.log(`Starting media downloads for Priyanka Ghule Makeup Studio...`);

  // 1. Download profile pic
  if (profile.profilePicUrlHD) {
    console.log('Downloading profile picture...');
    const ok = await downloadFile(profile.profilePicUrlHD, path.join(photosDir, 'profile_pic.jpg'));
    console.log(ok ? 'OK: profile_pic.jpg' : 'FAIL: profile_pic.jpg');
  }

  // 2. Download posts media
  console.log(`Processing ${posts.length} posts...`);
  let photoCount = 0;
  let videoCount = 0;

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    const shortCode = post.shortCode || post.id || `post_${i}`;
    console.log(`[Post ${i + 1}/${posts.length}] ${shortCode}`);

    // Download primary image/thumbnail
    if (post.displayUrl) {
      const ok = await downloadFile(post.displayUrl, path.join(photosDir, `${shortCode}.jpg`));
      if (ok) photoCount++;
    }

    // Download video if available
    if (post.videoUrl) {
      const ok = await downloadFile(post.videoUrl, path.join(videosDir, `${shortCode}.mp4`));
      if (ok) videoCount++;
    }

    // Download carousel child images if present
    if (post.childPosts && post.childPosts.length > 0) {
      for (let j = 0; j < post.childPosts.length; j++) {
        const child = post.childPosts[j];
        const childShortCode = child.shortCode || child.id || `${shortCode}_${j}`;
        if (child.displayUrl) {
          const ok = await downloadFile(child.displayUrl, path.join(photosDir, `${shortCode}_${j}.jpg`));
          if (ok) photoCount++;
        }
      }
    }
  }

  console.log(`Downloads completed! Successfully downloaded ${photoCount} photos and ${videoCount} videos.`);
}

main().catch((err) => {
  console.error('Unhandled downloader error:', err);
  process.exit(1);
});
