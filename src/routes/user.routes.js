import { Router } from "express";
import {
    getUsaerChannelProfile, loginUser, logoutUser, refreshAccessToken, registerUser, changePassword, getCurrentUser, updateUserDetails, updateUserAvatar, updateUserCoverImage, getUserWatchHistory
} from "../controllers/user.controller.js";
import { upload } from '../middlewares/multer.middleware.js'
import { verifyJwt } from "../middlewares/auth.middleware.js";


const router = Router()

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        }, {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser
)
router.route("/login").post(loginUser)

// secured Routes

router.route("/logout").post(verifyJwt, logoutUser)
router.route("/refreshToken").post(refreshAccessToken)

router.route("/change-password").post(verifyJwt, changePassword)
router.route("/current-user").get(verifyJwt, getCurrentUser)
router.route("/updeate-details").patch(verifyJwt, updateUserDetails)

router.route("/avatar").patch(verifyJwt, upload.single("avatar"), updateUserAvatar)
router.route("/cover-image").patch(verifyJwt, upload.single("coverImage"), updateUserCoverImage)

router.route("/c/:username").get(verifyJwt, getUsaerChannelProfile)
router.route("/watch-history").get(verifyJwt, getUserWatchHistory)



export default router