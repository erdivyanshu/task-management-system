//define interface for express request to include user property

declare namespace Express {
  export interface Request {
    user?: string;
  }
}

// declare global {
//   namespace Express {
//     interface Request {
//       user?: {
//         id: number;
//         email?: string;
//       };
//     }
//   }
// }

// export {};


