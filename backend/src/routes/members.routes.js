const express = require("express");

const {
  createMember,
  getMembers,
  deleteMember,
  getExpiredMembers,
  getExpiringMembers,
  renewMembership
} = require("../controllers/members.controllers.js");

const Router = express.Router();

Router.post("/create", createMember);

Router.get("/get", getMembers);

Router.post("/delete", deleteMember);


Router.post(
  "/renew-membership",
  renewMembership
);

Router.get("/expired-members", getExpiredMembers);

Router.get("/expiring-members", getExpiringMembers);

module.exports = Router;