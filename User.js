import { userConfig } from './userconfig.js';

export class User {
  constructor(name, email, avatar) {
    this.name = name;
    this.email = email;
    this.avatar = avatar;
    this.isAdmin = userConfig.isAdmin;
    this.isLoggedIn = userConfig.isLoggedIn;
  }

  getRole() {
    return this.isAdmin ? 'ადმინი' : 'მომხმარებელი';
  }

  checkLoggedIn() {
    return this.isLoggedIn;
  }
}