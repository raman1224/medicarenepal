// import passport from 'passport';
// import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
// import { Strategy as GitHubStrategy } from 'passport-github2';
// import User from '../models/User';

// // Debug: Log what's in environment variables
// console.log('GOOGLE_CLIENT_ID exists:', !!process.env.GOOGLE_CLIENT_ID);
// console.log('GOOGLE_CLIENT_SECRET exists:', !!process.env.GOOGLE_CLIENT_SECRET);
// console.log('GITHUB_CLIENT_ID exists:', !!process.env.GITHUB_CLIENT_ID);
// console.log('GITHUB_CLIENT_SECRET exists:', !!process.env.GITHUB_CLIENT_SECRET);

// // Check if OAuth credentials are configured - CORRECTED
// const hasGoogleCredentials = Boolean(
//   process.env.GOOGLE_CLIENT_ID && 
//   process.env.GOOGLE_CLIENT_SECRET && 
//   process.env.GOOGLE_CLIENT_ID.trim() !== '' && 
//   process.env.GOOGLE_CLIENT_SECRET.trim() !== ''
// );

// const hasGitHubCredentials = Boolean(
//   process.env.GITHUB_CLIENT_ID && 
//   process.env.GITHUB_CLIENT_SECRET && 
//   process.env.GITHUB_CLIENT_ID.trim() !== '' && 
//   process.env.GITHUB_CLIENT_SECRET.trim() !== ''
// );

// console.log('hasGoogleCredentials:', hasGoogleCredentials);
// console.log('hasGitHubCredentials:', hasGitHubCredentials);

// // Configure Google OAuth only if credentials exist
// if (hasGoogleCredentials) {
//   try {
//     passport.use(
//       new GoogleStrategy(
//         {
//           clientID: process.env.GOOGLE_CLIENT_ID!.trim(),
//           clientSecret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
//           callbackURL: process.env.GOOGLE_CALLBACK_URL || '/api/v1/auth/google/callback',
//           scope: ['profile', 'email'],
//         },
//         async (accessToken, refreshToken, profile, done) => {
//           try {
//             console.log('Google OAuth profile received:', profile.id);
            
//             // Check if user exists
//             let user = await User.findOne({ 
//               $or: [
//                 { email: profile.emails?.[0]?.value },
//                 { googleId: profile.id }
//               ]
//             });
            
//             if (!user) {
//               // Create new user
//               user = await User.create({
//                 name: profile.displayName,
//                 email: profile.emails?.[0]?.value,
//                 avatar: profile.photos?.[0]?.value,
//                 authProvider: 'google',
//                 googleId: profile.id,
//                 isVerified: true,
//                 role: 'patient',
//               });
//               console.log('New Google OAuth user created:', user.email);
//             } else {
//               // Update existing user
//               user.googleId = profile.id;
//               user.authProvider = 'google';
//               user.lastLogin = new Date();
//               user.isVerified = true;
//               if (!user.avatar && profile.photos?.[0]?.value) {
//                 user.avatar = profile.photos?.[0]?.value;
//               }
//               await user.save();
//               console.log('Existing user updated via Google OAuth:', user.email);
//             }
            
//             return done(null, user);
//           } catch (error) {
//             console.error('Google OAuth callback error:', error);
//             return done(error as Error, undefined);
//           }
//         }
//       )
//     );
//     console.log('✅ Google OAuth strategy configured successfully');
//   } catch (error) {
//     console.error('❌ Failed to configure Google OAuth:', error);
//   }
// } else {
//   console.warn('⚠️ Google OAuth credentials not configured or empty');
// }

// // Configure GitHub OAuth only if credentials exist
// if (hasGitHubCredentials) {
//   try {
//     passport.use(
//       new GitHubStrategy(
//         {
//           clientID: process.env.GITHUB_CLIENT_ID!.trim(),
//           clientSecret: process.env.GITHUB_CLIENT_SECRET!.trim(),
//           callbackURL: process.env.GITHUB_CALLBACK_URL || '/api/v1/auth/github/callback',
//           scope: ['user:email'],
//         },
//         async (accessToken: string, refreshToken: string, profile: any, done: any) => {
//           try {
//             console.log('GitHub OAuth profile received:', profile.id);
            
//             const email = profile.emails?.[0]?.value || `${profile.username}@github.com`;
            
//             let user = await User.findOne({ 
//               $or: [
//                 { email },
//                 { githubId: profile.id }
//               ]
//             });
            
//             if (!user) {
//               user = await User.create({
//                 name: profile.displayName || profile.username,
//                 email,
//                 avatar: profile.photos?.[0]?.value,
//                 authProvider: 'github',
//                 githubId: profile.id,
//                 isVerified: true,
//                 role: 'patient',
//               });
//               console.log('New GitHub OAuth user created:', user.email);
//             } else {
//               user.githubId = profile.id;
//               user.authProvider = 'github';
//               user.lastLogin = new Date();
//               user.isVerified = true;
//               if (!user.avatar && profile.photos?.[0]?.value) {
//                 user.avatar = profile.photos?.[0]?.value;
//               }
//               await user.save();
//               console.log('Existing user updated via GitHub OAuth:', user.email);
//             }
            
//             return done(null, user);
//           } catch (error) {
//             console.error('GitHub OAuth callback error:', error);
//             return done(error as Error, undefined);
//           }
//         }
//       )
//     );
//     console.log('✅ GitHub OAuth strategy configured successfully');
//   } catch (error) {
//     console.error('❌ Failed to configure GitHub OAuth:', error);
//   }
// } else {
//   console.warn('⚠️ GitHub OAuth credentials not configured or empty');
// }

// // Serialize user
// passport.serializeUser((user: any, done) => {
//   done(null, user.id);
// });

// // Deserialize user
// passport.deserializeUser(async (id: string, done) => {
//   try {
//     const user = await User.findById(id);
//     done(null, user);
//   } catch (error) {
//     done(error, null);
//   }
// });

// console.log('✅ OAuth configuration completed');
// export default passport;


import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GitHubStrategy } from 'passport-github2';
import User from '../models/User';

// Debug: Log what's in environment variables
console.log('GOOGLE_CLIENT_ID exists:', !!process.env.GOOGLE_CLIENT_ID);
console.log('GOOGLE_CLIENT_SECRET exists:', !!process.env.GOOGLE_CLIENT_SECRET);
console.log('GITHUB_CLIENT_ID exists:', !!process.env.GITHUB_CLIENT_ID);
console.log('GITHUB_CLIENT_SECRET exists:', !!process.env.GITHUB_CLIENT_SECRET);

// IMPORTANT: Get the server URL from env or default
const SERVER_URL = process.env.SERVER_URL || 'http://localhost:5000';
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';

// Check if OAuth credentials are configured
const hasGoogleCredentials = Boolean(
  process.env.GOOGLE_CLIENT_ID && 
  process.env.GOOGLE_CLIENT_SECRET && 
  process.env.GOOGLE_CLIENT_ID.trim() !== '' && 
  process.env.GOOGLE_CLIENT_SECRET.trim() !== ''
);

const hasGitHubCredentials = Boolean(
  process.env.GITHUB_CLIENT_ID && 
  process.env.GITHUB_CLIENT_SECRET && 
  process.env.GITHUB_CLIENT_ID.trim() !== '' && 
  process.env.GITHUB_CLIENT_SECRET.trim() !== ''
);

console.log('hasGoogleCredentials:', hasGoogleCredentials);
console.log('hasGitHubCredentials:', hasGitHubCredentials);
console.log('SERVER_URL:', SERVER_URL);
console.log('CLIENT_URL:', CLIENT_URL);

// Configure Google OAuth only if credentials exist
if (hasGoogleCredentials) {
  try {
    passport.use(
      new GoogleStrategy(
        {
          clientID: process.env.GOOGLE_CLIENT_ID!.trim(),
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!.trim(),
          callbackURL: process.env.GOOGLE_CALLBACK_URL || `${SERVER_URL}/api/v1/auth/google/callback`,
          scope: ['profile', 'email'],
        },
        async (accessToken, refreshToken, profile, done) => {
          try {
            console.log('Google OAuth profile received:', profile.id);
            
            // Check if user exists
            let user = await User.findOne({ 
              $or: [
                { email: profile.emails?.[0]?.value },
                { googleId: profile.id }
              ]
            });
            
            if (!user) {
              // Create new user
              user = await User.create({
                name: profile.displayName,
                email: profile.emails?.[0]?.value,
                avatar: profile.photos?.[0]?.value,
                authProvider: 'google',
                googleId: profile.id,
                isVerified: true,
                role: 'patient',
              });
              console.log('New Google OAuth user created:', user.email);
            } else {
              // Update existing user
              user.googleId = profile.id;
              user.authProvider = 'google';
              user.lastLogin = new Date();
              user.isVerified = true;
              if (!user.avatar && profile.photos?.[0]?.value) {
                user.avatar = profile.photos?.[0]?.value;
              }
              await user.save();
              console.log('Existing user updated via Google OAuth:', user.email);
            }
            
            return done(null, user);
          } catch (error) {
            console.error('Google OAuth callback error:', error);
            return done(error as Error, undefined);
          }
        }
      )
    );
    console.log('✅ Google OAuth strategy configured successfully');
  } catch (error) {
    console.error('❌ Failed to configure Google OAuth:', error);
  }
} else {
  console.warn('⚠️ Google OAuth credentials not configured or empty');
}

// Configure GitHub OAuth only if credentials exist
if (hasGitHubCredentials) {
  try {
    passport.use(
      new GitHubStrategy(
        {
          clientID: process.env.GITHUB_CLIENT_ID!.trim(),
          clientSecret: process.env.GITHUB_CLIENT_SECRET!.trim(),
          callbackURL: process.env.GITHUB_CALLBACK_URL || `${SERVER_URL}/api/v1/auth/github/callback`,
          scope: ['user:email'],
        },
        async (accessToken: string, refreshToken: string, profile: any, done: any) => {
          try {
            console.log('GitHub OAuth profile received:', profile.id);
            
            const email = profile.emails?.[0]?.value || `${profile.username}@github.com`;
            
            let user = await User.findOne({ 
              $or: [
                { email },
                { githubId: profile.id }
              ]
            });
            
            if (!user) {
              user = await User.create({
                name: profile.displayName || profile.username,
                email,
                avatar: profile.photos?.[0]?.value,
                authProvider: 'github',
                githubId: profile.id,
                isVerified: true,
                role: 'patient',
              });
              console.log('New GitHub OAuth user created:', user.email);
            } else {
              user.githubId = profile.id;
              user.authProvider = 'github';
              user.lastLogin = new Date();
              user.isVerified = true;
              if (!user.avatar && profile.photos?.[0]?.value) {
                user.avatar = profile.photos?.[0]?.value;
              }
              await user.save();
              console.log('Existing user updated via GitHub OAuth:', user.email);
            }
            
            return done(null, user);
          } catch (error) {
            console.error('GitHub OAuth callback error:', error);
            return done(error as Error, undefined);
          }
        }
      )
    );
    console.log('✅ GitHub OAuth strategy configured successfully');
  } catch (error) {
    console.error('❌ Failed to configure GitHub OAuth:', error);
  }
} else {
  console.warn('⚠️ GitHub OAuth credentials not configured or empty');
}

// Serialize user
passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

// Deserialize user
passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

console.log('✅ OAuth configuration completed');
export default passport;