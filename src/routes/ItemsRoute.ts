import express from 'express'
import { ItemsController } from "../controller/ItemsController"

const Router=express.Router()


Router.get('/',ItemsController.getItems)
Router.get('/:id',ItemsController.getItemsById)
Router.post('/',ItemsController.createItems)
Router.put('/:id',ItemsController.updateItems)
Router.delete('/:id',ItemsController.deleteItems)
Router.patch('/:id',ItemsController.patchItems)

export default Router