const { ChatMessage, TradingSignal, User, Asset } = require('../models/index');

exports.saveMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const user_id = req.user.id;

    const newMessage = await ChatMessage.create({
      user_id,
      message
    });

    const messageWithUser = await ChatMessage.findByPk(newMessage.id, {
      include: [{
        model: User,
        as: 'user',
        attributes: ['username']
      }]
    });

    res.status(201).json({
      status: 'success',
      data: messageWithUser
    });
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({
      status: 'error',
      message: 'Une erreur est survenue lors de l\'enregistrement du message'
    });
  }
};

exports.getRecentMessages = async (req, res) => {
  try {
    const messages = await ChatMessage.findAll({
      include: [{
        model: User,
        as: 'user',
        attributes: ['username']
      }],
      order: [['created_at', 'DESC']],
      limit: 50
    });

    res.status(200).json({
      status: 'success',
      data: messages.reverse()
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({
      status: 'error',
      message: 'Une erreur est survenue lors de la récupération des messages'
    });
  }
};

exports.createSignal = async (req, res) => {
  try {
    const { asset_id, type, price, confidence } = req.body;
    const user_id = req.user.id;

    const newSignal = await TradingSignal.create({
      user_id,
      asset_id,
      type,
      price,
      confidence
    });

    const signalWithDetails = await TradingSignal.findByPk(newSignal.id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['username']
        },
        {
          model: Asset,
          as: 'asset',
          attributes: ['symbol', 'name']
        }
      ]
    });

    res.status(201).json({
      status: 'success',
      data: signalWithDetails
    });
  } catch (error) {
    console.error('Error creating signal:', error);
    res.status(500).json({
      status: 'error',
      message: 'Une erreur est survenue lors de la création du signal'
    });
  }
};

exports.getRecentSignals = async (req, res) => {
  try {
    const signals = await TradingSignal.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['username']
        },
        {
          model: Asset,
          as: 'asset',
          attributes: ['symbol', 'name']
        }
      ],
      order: [['created_at', 'DESC']],
      limit: 10
    });

    res.status(200).json({
      status: 'success',
      data: signals
    });
  } catch (error) {
    console.error('Error fetching signals:', error);
    res.status(500).json({
      status: 'error',
      message: 'Une erreur est survenue lors de la récupération des signaux'
    });
  }
};