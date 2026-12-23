class Post {
  constructor(id, author, imageUrl, caption, createdAt = new Date()) {
    this.id = id;
    this.author = author;
    this.imageUrl = imageUrl;
    this.caption = caption;
    this.likes = [];
    this.comments = [];
    this.createdAt = createdAt;
  }

  like(user) {
    if (!this.likes.includes(user)) this.likes.push(user);
  }

  unlike(user) {
    this.likes = this.likes.filter((u) => u !== user);
  }

  addComment(comment) {
    this.comments.push(comment);
  }
}

module.exports = Post;