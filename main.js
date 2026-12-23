const App = require("./app.js");
const User = require("./user.js");
const Post = require("./post.js");
const Comment = require("./comment.js");


function names(users) {
  return users.map((u) => u.username).join(", ") || "yok";
}

function count(number, word) {
  return `${number} ${word}${number === 1 ? "" : "s"}`;
} 


function showProfile(user) {
  console.log(`@${user.username}`);
  console.log(`  Takipçi (${user.followers.length}): ${names(user.followers)}`);
  console.log(`  Takip (${user.following.length}): ${names(user.following)}`);
  console.log(`  Toplam beğeni: ${app.getTotalLikes(user)}`);
}

function showPost(post) {
  console.log(`\n@${post.author.username} - ${post.createdAt.toLocaleString("tr-TR")}`);
  console.log(`  [${post.imageUrl}] ${post.caption}`);
  console.log(`  ${post.likes.length} beğeni: ${names(post.likes)}`);
  console.log(`  ${post.comments.length} yorum`);
  for (const c of post.comments) {
    console.log(`    @${c.author.username}: ${c.text} (${c.createdAt.toLocaleString("tr-TR")})`);
  }
}

//---------- Users ----------

const app = new App();

const ali = new User(1, "ali");
const ayse = new User(2, "ayse");
const mehmet = new User(3, "mehmet");
const zeynep = new User(4, "zeynep");

app.addUser(ali);
app.addUser(ayse);
app.addUser(mehmet);
app.addUser(zeynep);

// ---------- Follows ----------

ayse.follow(ali);
ayse.follow(mehmet);
ayse.follow(zeynep);
ali.follow(ayse);
ali.follow(zeynep);
mehmet.follow(ayse);
mehmet.follow(ali);
zeynep.follow(ayse);

// ---------- Posts ----------

const post1 = new Post(1, ali, "cappadocia.jpg", "The balloons were amazing!", new Date("2026-12-20T08:15:00"));
const post2 = new Post(2, mehmet, "coffee.jpg", "Start the day with coffee", new Date("2026-12-21T09:40:00"));
const post3 = new Post(3, zeynep, "cat.jpg", "The new boss of the house", new Date("2026-12-22T19:05:00"));
const post4 = new Post(4, ayse, "beach.jpg", "The sea is beautiful in winter", new Date("2026-12-22T16:30:00"));

app.addPost(post1);
app.addPost(post2);
app.addPost(post3);
app.addPost(post4);

// ---------- Likes ----------

post1.like(ayse);
post1.like(mehmet);
post1.like(ayse); // a second like from the same user is ignored
post2.like(ayse);
post3.like(ali);
post3.like(ayse);
post3.like(mehmet);
post4.like(ali);
post4.like(zeynep);

// ---------- Comments ----------

post1.addComment(new Comment(1, ayse, "I'm coming with you next time!", new Date("2026-12-20T08:42:00")));
post1.addComment(new Comment(2, mehmet, "What time did you wake up?", new Date("2026-12-20T10:03:00")));
post1.addComment(new Comment(3, ali, "At 5 in the morning :)", new Date("2026-12-20T10:11:00")));
post3.addComment(new Comment(4, ali, "What's the cat's name?", new Date("2026-12-22T19:20:00")));
post3.addComment(new Comment(5, zeynep, "Pamuk", new Date("2026-12-22T19:26:00")));
post4.addComment(new Comment(6, zeynep, "Where is this?")); // no date given: uses the current time

// ---------- Results ----------

console.log("===== PROFILES =====");
for (const user of app.users) showProfile(user);

console.log("\n===== AYSE'S FEED =====");
for (const post of app.getFeed(ayse)) showPost(post);

console.log("\n===== AYSE'S POST =====");
showPost(post4);

console.log("\n===== UNLIKE =====");
console.log(`Before: ${count(post3.likes.length, "like")}`);
post3.unlike(mehmet);
console.log(`After Mehmet unliked: ${count(post3.likes.length, "like")}`);

console.log("\n===== UNFOLLOW =====");
ayse.unfollow(mehmet);
console.log(`Is Ayse following Mehmet: ${ayse.following.includes(mehmet)}`);
console.log(`Is Mehmet following Ayse: ${mehmet.following.includes(ayse)}`);

console.log("\n===== REMOVE FOLLOWER =====");
ayse.removeFollower(ali);
console.log(`Is Ayse following Ali: ${ayse.following.includes(ali)}`);
console.log(`Is Ali following Ayse: ${ali.following.includes(ayse)}`);

console.log("\n===== AYSE'S FINAL PROFILE =====");
showProfile(ayse);
console.log(`  Feed: ${count(app.getFeed(ayse).length, "post")}`);


