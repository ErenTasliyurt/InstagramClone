class User {
  constructor(id, username) {
    this.id = id;
    this.username = username;
    this.followers = []; 
    this.following = []; 
  }

  
  follow(user) {
    if (user === this || this.following.includes(user)) return;
    this.following.push(user);
    user.followers.push(this);
  }

  
  unfollow(user) {
    this.following = this.following.filter((u) => u !== user);
    user.followers = user.followers.filter((u) => u !== this);
  }

  
  removeFollower(user) {
    this.followers = this.followers.filter((u) => u !== user);
    user.following = user.following.filter((u) => u !== this);
  }
}

module.exports = User;