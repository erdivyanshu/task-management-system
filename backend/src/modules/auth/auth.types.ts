//DTO means Data Transfer Object.
/*It is a simple TypeScript object that defines:

what fields the API expects

what types those fields must have

ensures your controller receives clean, typed data

It does NOT contain logic — it only defines structure.*/

export interface RegisterDTO {
  name: string;
  email: string;
  password: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}
