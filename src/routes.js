import { Router } from "express";
import UserController from "./app/controllers/UserController";
import multer from "multer";
import multerConfig from "./config/multer";
import SessionController from "./app/controllers/SessionController";
import ProductsController from "./app/controllers/ProductsController";
import authMiddleware from "./app/middlewares/auth";
import CategoryController from "./app/controllers/CategoryController";
import OrderController  from "./app/controllers/OrderController";

const routes = new Router();

const upload = multer(multerConfig)

routes.post("/users", UserController.store)
routes.post('/session', SessionController.store)


routes.use(authMiddleware)

routes.post('/products',upload.single('file'),  ProductsController.store)
routes.get('/products', ProductsController.index)
routes.put('/products/:id',upload.single('file'),  ProductsController.update)
routes.post('/categories',upload.single('file'), CategoryController.store)
routes.get('/categories', CategoryController.index)
routes.put('/categories/:id',upload.single('file'),  CategoryController.update)
routes.get('/orders', OrderController.index)
routes.post('/orders', OrderController.store)
routes.put('/orders/:id', OrderController.update)


export default routes;
