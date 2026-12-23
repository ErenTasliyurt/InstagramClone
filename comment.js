class Comment {
  constructor(id, author, text, createdAt = new Date()) {
    this.id = id;
    this.author = author;
    this.text = text;
    this.createdAt = createdAt;
  }
}

module.exports = Comment;