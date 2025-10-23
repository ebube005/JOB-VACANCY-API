const express = require("express");
const router = express.Router();
const { getJobs, getAJob, updateJob,createJob,deleteJob} = require("./jobcontroller");

router.route("/").get(getJobs); // GET /api/jobs
router.route("/:id").get(getAJob); // GET /api/jobs/:id
router.route("/:id").put(updateJob); // PUT /api/jobs/:id
router.route("/").post(createJob);// POST /api/jobs
router.route("/:id").delete(deleteJob); //DELETE /api/jobs/:id
module.exports = router;
