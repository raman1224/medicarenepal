// import { IUser } from '../models/User';

// declare global {
//   namespace Express {
//     interface Request {
//       user?: {
//         id: string;
//       };
//     }
//     interface User extends IUser {}
//   }
// }

// export {}; // This makes the file a module
import { IUser } from '../models/User';

declare global {
  namespace Express {
    interface User {
      id: string;
      _id: string;
      name: string;
      email: string;
      role: string;
    }

    interface Request {
      user?: User;
    }
  }
}