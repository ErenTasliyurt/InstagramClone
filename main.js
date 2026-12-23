const App = require("./app.js");
const User = require("./user.js");
const Post = require("./post.js");
const Comment = require("./comment.js");


function names(users) {
  return users.map((u) => u.username).join(", ") || "yok";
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



