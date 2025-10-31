import jsonServer from "json-server";
import auth from "json-server-auth";
import cors from "cors";

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.db = router.db;

server.use(cors());
server.use(middlewares);
server.use(auth);
server.use(router);

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`✅ JSON Server with Auth running on http://localhost:${PORT}`);
});
