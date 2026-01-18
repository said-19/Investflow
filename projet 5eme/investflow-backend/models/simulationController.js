const { Simulation } = require('../models');

exports.getSimulations = async (req, res) => {
  try {
    const simulations = await Simulation.findAll({
      order: [['createdAt', 'ASC']]
    });
    res.status(200).json({
      status: 'success',
      data: simulations
    });
  } catch (error) {
    console.error('Error fetching simulations:', error);
    res.status(500).json({ status: 'error', message: 'Failed to fetch simulations' });
  }
};

exports.startSimulation = async (req, res) => {
  try {
    const { simulationId } = req.body;
    const simulation = await Simulation.findByPk(simulationId);
    if (!simulation) {
      return res.status(404).json({ status: 'error', message: 'Simulation not found' });
    }
    // Pour l'instant, on retourne juste un message de succès.
    res.status(200).json({ status: 'success', message: `Simulation '${simulation.title}' started.` });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Failed to start simulation' });
  }
};