const express = require("express");
const router = express.Router();
const auth = require("../../middlewares/authMiddleware");
const controller = require("../../controllers/commandeMedController");
const {
  validateCreateCommandeMedailles,
  validateUpdateCommandeMedailles,
} = require("../../middlewares/validateCommandeMedailles");
// router.post('/', upload.single('photo'), validatePartenaire, controller.create);

router.post("/", controller.create);

router.get("/liste", auth,controller.read_liste);

router.get("/liste_by_type", controller.read);

router.get("/read_type", controller.read_type);

// router.get("/:id", auth, controller.readOne);

router.get("/statBoutiques", auth, controller.statistiquePro);

router.put(
  "/:id_commande_medailles",
  validateUpdateCommandeMedailles,
  controller.update
);
router.delete("/:id", auth, controller.delete);

module.exports = router;
