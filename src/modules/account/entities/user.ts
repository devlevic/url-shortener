export class User {
  id: string;

  email: string;
  password: string;

  createdAt: Date;
  updatedAt?: Date;
  deletedAt?: Date;

  constructor(props: User) {
    this.id = props.id;

    this.email = props.email;
    this.password = props.password;

    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
    this.deletedAt = props.deletedAt;
  }
}
