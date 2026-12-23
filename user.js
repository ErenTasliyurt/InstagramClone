class User {
  constructor(id, username) {
    this.id = id;
    this.username = username;
    this.followers = []; // beni takip edenler
    this.following = []; // benim takip ettiklerim
  }

  // Ben onu takip ederim
  follow(user) {
    if (user === this || this.following.includes(user)) return;
    this.following.push(user);
    user.followers.push(this);
  }

  // Ben onu takip etmeyi bırakırım
  unfollow(user) {
    this.following = this.following.filter((u) => u !== user);
    user.followers = user.followers.filter((u) => u !== this);
  }

  // O beni takip etmeyi bırakır, benim takibim sürer
  removeFollower(user) {
    this.followers = this.followers.filter((u) => u !== user);
    user.following = user.following.filter((u) => u !== this);
  }
}

module.exports = User;