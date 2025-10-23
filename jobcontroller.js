const asyncHandler = require("express-async-handler");
const fs = require("fs");
const path = require("path");
const DATA_FILE = "C:/Users/Ebube/Desktop/Vivian-user/data.json";
function writeJobs(jobs) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(jobs, null, 2), "utf8");
}
function readJobs() {
  const raw = fs.readFileSync(DATA_FILE, "utf8");
  //   const parsed = JSOn.parse(rawData);
  return JSON.parse(raw);
}
//@desc Get all jobs
//@route GET /api/jobs
//@access Public
const getJobs = asyncHandler(async (req, res) => {
  //   const rawData = fs.readFileSync(DATA_FILE, "utf-8");
  const jobs = readJobs();
  res.status(200).json(jobs);
});

// @desc Get a single job by ID
// @route GET /api/jobs/:id
// @access Public
const getAJob = asyncHandler(async (req, res) => {
  const rawData = fs.readFileSync(DATA_FILE, "utf-8");
  const jobs = JSON.parse(rawData);
  const job = jobs.find((j) => j.id === parseInt(req.params.id));

  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  res.status(200).json(job);
});

//@desc Update a job role
//@route PUT /api/jobs/:id
//@access public
const updateJob = asyncHandler(async (req, res) => {
  const jobs = readJobs();
  const index = jobs.findIndex((j) => j.id === parseInt(req.params.id));
  if (index === -1) {
    res.status(404);
    throw new Error("Job not found");
  }
  jobs[index] = { ...jobs[index], ...req.body };
  function writeJobs(jobs) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(jobs, null, 2), "utf8");
  }
  writeJobs(jobs);
  res.status(200).json({
    message: "Job updated successfully",
    job: jobs[index],
  });
});

//@desc CREATE a job
//@route POST /api/jobs
//@access public
const createJob = asyncHandler(async (req, res) => {
  const jobs = readJobs();
  const newJob = {
    id: jobs.length > 0 ? jobs[jobs.length - 1].id + 1 : 1,
    ...req.body,
  };
  function writeJobs(jobs) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(jobs, null, 2), "utf8");
  }
  jobs.push(newJob);
  writeJobs(jobs);
  res.status(201).json({
    message: "Job added successfully",
    job: newJob,
  });
});
//@desc Delete a job
//@route DELETE /api/jobs/:id
//@access Public
const deleteJob = asyncHandler(async (req, res) => {
  const jobs = readJobs();
  const jobId = parseInt(req.params.id);
  const index = jobs.findIndex((j) => j.id === jobId);
  if (index === -1) {
    res.status(404);
    throw new Error("Job not found");
  }
  const deletedJob = jobs.splice(index, 1)[0];
  writeJobs(jobs);

  res.status(200).json({
    message: "Job deleted successfully",
    deletedJob,
  });
});
module.exports = {
  getJobs,
  getAJob,
  updateJob,
  createJob,
  deleteJob,
};
