const Plan = require("../models/plan.models");

const createPlan = async (req, res) => {

  try {

    const plan = await Plan.create(req.body);

    return res.status(201).json({
      status: 201,
      message: "Plan created successfully",
      data: plan,
    });

  } catch (error) {

    return res.status(500).json({
      status: 500,
      message: error.message,
    });

  }

};

const getPlans = async (req, res) => {

  try {

    const plans = await Plan.find({
      status: true,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      status: 200,
      data: plans,
    });

  } catch (error) {

    return res.status(500).json({
      status: 500,
      message: error.message,
    });

  }

};

const deletePlan = async (req, res) => {

  try {

    const { id } = req.body;

    await Plan.findByIdAndDelete(id);

    return res.status(200).json({
      status: 200,
      message: "Plan deleted successfully",
    });

  } catch (error) {

    return res.status(500).json({
      status: 500,
      message: error.message,
    });

  }

};

module.exports = {
  createPlan,
  getPlans,
  deletePlan,
};