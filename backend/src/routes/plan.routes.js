const express = require("express");

const {
  createPlan,
  getPlans,
  deletePlan,
} = require("../controllers/plan.controllers.js");

const Router = express.Router();

Router.post("/create", createPlan);

Router.get("/get", getPlans);

Router.post("/delete", deletePlan);

module.exports = Router;