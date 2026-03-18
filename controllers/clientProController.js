const { sequelize } = require('../models');
const {ValidationError,UniqueConstraintError}=require('sequelize')
const { Op } = require('sequelize')
const ClientPro = require('../models/ClientPro')(sequelize, require('sequelize').DataTypes);

module.exports = {
  // Créer un client professionnel
   async create(req, res) {
    ClientPro.create(req.body)
      .then(client => {
        const message = `Votre inscription à été effective.`
        res.json({ message, data: client })
      })
      .catch( error => {
        if(error instanceof ValidationError){
          return res.status(400).json({message:error.message,data:error})
        }

        if(error instanceof UniqueConstraintError){
          return res.status(400).json({message:error.message,data:error})
        }

        const message= 'Veillez réessayé dans quelques instant'
        res.status( 500 ).json( { message,data:error } )
      })
  },

  // Lister de tous les clients professionnels
  async read(req, res) {
    if(req.query.nom){
        const nom=req.query.nom
        const limit=parseInt(req.query.limit) || 5
  
        if(nom.length<2){
          const message=`Le terme de recherche doit contenir au moins 2 caractères.`
          return res.status(400).json({message})
        }
        return ClientPro.findAndCountAll({
          where:{
            nom:{
              [Op.like]: `%${nom}%`
            }
          },
          order : ['nom'],
          limit:limit
          })
        .then(({count,rows}) => {
          const message=`Il y a ${count}  client qui correspondent au terme de recherche ${nom}.`
          res.json({message,data:rows})
        })
      }else{
        ClientPro.findAll({order : ['nom']})
        .then(client => {
          const message = 'La liste des clients a bien été récupérée.'
          res.json({ message, data: client })
        })
        .catch( error => {
          const message= `La liste des clients n'a pu etre recupérée.Réessayez dans quelques instant`
          res.status( 500 ).json( { message,data:error } )
        })
      }
  },

  // Modifier un client professionnel
  async update(req, res) {
    const id = req.params.id
    ClientPro.update(req.body, {
      where: { id_client_pro: id }
    })
    .then(_ => {
      return ClientPro.findByPk(id).then(client => {
      
        if(client===null){
          const message='Le client demandé n\'existe pas.Réessayez avec un autre identifiant.';
          return  res.status(404).json({message})
        }

        const message = `Le client ${client.nom} a bien été modifié.`
        res.json({message, data: client })
      })
      
    })
    .catch( error => {
      if(error instanceof ValidationError){
        return res.status(400).json({message:error.message,data:error})
      }

      if(error instanceof UniqueConstraintError){
        return res.status(400).json({message:error.message,data:error})
      }

      const message= 'Le client n\'a pas pu etre modifié.Réessayez dans quelques instant'
      res.status( 500 ).json( { message,data:error } )
    })
  },


};
