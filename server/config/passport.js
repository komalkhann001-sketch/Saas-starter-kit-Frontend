const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');
const Organization = require('../models/Organization');

module.exports = function (passport) {
  if (process.env.GOOGLE_CLIENT_ID) {
    passport.use(
      new GoogleStrategy(
        {
          clientID: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
          callbackURL: process.env.GOOGLE_CALLBACK_URL,
        },
        async (accessToken, refreshToken, profile, done) => {
          const newUser = {
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails[0].value,
            avatar: profile.photos[0].value,
          };

          try {
            let user = await User.findOne({ email: profile.emails[0].value });

            if (user) {
              // Update user with googleId if they already existed via email
              if (!user.googleId) {
                user.googleId = profile.id;
                await user.save();
              }
              done(null, user);
            } else {
              // Create new user and organization
              user = await User.create(newUser);
              
              const orgName = `${profile.displayName}'s Organization`;
              const slug = orgName.toLowerCase().split(' ').join('-');
              const organization = await Organization.create({
                name: orgName,
                slug,
                ownerId: user._id,
                members: [{ userId: user._id, role: 'admin' }],
              });

              user.organizationId = organization._id;
              user.role = 'admin';
              await user.save();
              
              done(null, user);
            }
          } catch (err) {
            console.error(err);
            done(err, null);
          }
        }
      )
    );
  }

  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  });
};
