import { Router } from "express";
import { articleRouter } from "../modules/articles/routes/article.route";
import { authRouter } from "../modules/auth/routes/auth.route";
import { categoryRouter } from "../modules/categories/routes/category.route";
import { commentRouter } from "../modules/comments/routes/comment.route";
import { subscriberRouter } from "../modules/subscribers/routes/subscriber.route";
import { userRouter } from "../modules/users/routes/user.route";
import { mediaRouter } from "../modules/media/routes/media.route";

const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
  res.status(200).json({ success: true, message: "API is healthy" });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/users", userRouter);
apiRouter.use("/categories", categoryRouter);
apiRouter.use("/articles", articleRouter);
apiRouter.use("/comments", commentRouter);
apiRouter.use("/subscribers", subscriberRouter);
apiRouter.use("/media", mediaRouter);

export { apiRouter };
