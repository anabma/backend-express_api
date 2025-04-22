import { Router } from "express";
import * as controller from '../controllers/auth.controller'
import passport from "passport";


const router = Router()

router.get('/google', passport.authenticate('google', {
    // initiates passport process -> passport.ts
    // scope defines what variabels we want from the google account API
    scope: ['profile', 'email']
}))
router.get('/google/callback', passport.authenticate('google',{
    failureRedirect: 'http://localhost:5173/login',
    failureMessage: true
}), controller.oauthCallback)
router.post('/logout', controller.logout)
router.get('/current/log', controller.getAuth)




export default router