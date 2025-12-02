const express = require('express');
const { createStudentC ,  IssueBillsToAClassC , issueBillForStudentC } = require('../controller/BillRelatedIssues.js')


let Router = express.Router();


Router.post('/v1/billAClass' , IssueBillsToAClassC)
Router.post('/v1/billAStudent' , issueBillForStudentC)


module.exports = {Router}
