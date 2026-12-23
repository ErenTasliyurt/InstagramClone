class App {
  constructor() {
    this.users = [];
    this.posts = [];
  }

  addUser(user) {
    this.users.push(user);
  }

  addPost(post) {
    this.posts.push(post);
  }

  
  getFeed(user) {
    return this.posts
      .filter((post) => user.following.includes(post.author))
      .sort((a, b) => b.createdAt - a.createdAt);
  }

 
  getTotalLikes(user) {
    let total = 0;
    for (const post of this.posts) {
      if (post.author === user) total += post.likes.length;
    }
    return total;
  }
}

module.exports = App;