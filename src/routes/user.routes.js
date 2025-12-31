
const router = require("express").Router();
const user = require("../controllers/user.controller");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

router.get("/", auth, role("admin"), user.getAllUsers);
router.patch("/:id/activate", auth, role("admin"), user.activateUser);
router.patch("/:id/deactivate", auth, role("admin"), user.deactivateUser);

router.put("/profile", auth, user.updateProfile);
router.put("/change-password", auth, user.changePassword);

module.exports = router;
