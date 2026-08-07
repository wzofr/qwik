import passport, { Profile } from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth2';
import { config } from './env';
import { Model } from '../models';
import { CONSTANTS } from '../constants';

passport.use(new GoogleStrategy(
    {
        clientID: config.auth_providers.google.CLIENT_ID,
        clientSecret: config.auth_providers.google.CLIENT_SECRET,
        callbackURL: 'http://localhost:3000/auth/google/callback',
        passReqToCallback: true
    },
    async (request: any, accessToken: string, refreshToken: string, profile: Profile, done: any) => {
        console.log(profile);

        let user = await Model.User.findOne({
            google_id: profile.id
        });

        if (!user) {
            // Create a new user
            user = await Model.User.create({
                google_id: profile.id,
                email: (profile.emails && profile.emails.length > 0) ? profile.emails[0].value : profile.id,
                _info: {
                    displayName: profile.displayName,
                    picture: (profile.photos && profile.photos.length > 0) ? profile.photos[0].value : 'undefined'
                }
            });

            // Create a template with default values ​​(rule: minimum of 1 template per user)
            const template = await Model.Template.create({
                ...CONSTANTS.DEFAULT.STYLES,
                created_by: profile.id,
                template_name: 'First Template'
            }); 

            // Update the default user template for `preferences`
            await Model.User.findByIdAndUpdate(user.id, {
                preferences: {
                    template_id: template.id,
                    caption_lang_code: 'es'
                }
            });
        };
        return done(null, profile);
    }
));
