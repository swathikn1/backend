import express from 'express'
import { CategoryController } from '../controller/CategoryController'

const Router=express.Router();

Router.get('/',CategoryController.getCategory)
Router.get('/',CategoryController.getCategoryById)
Router.post('/',CategoryController.createCategory)
Router.put('/:id',CategoryController.updateCategory)
Router.delete('/:id',CategoryController.deleteCategory)
Router.patch('/:id',CategoryController.patchCategory)


export default Router;