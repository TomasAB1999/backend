import residenteRouter from "./ResidenteRouter.js";
import reservaRouter from "./ReservaRouter.js";
import canchaRouter from "./CanchaRouter.js";
const routerAPI = (app) => {
    app.use("/api/residentes", residenteRouter);
    app.use("/api/reservas", reservaRouter);
    app.use("/api/canchas", canchaRouter);
};

export default routerAPI;
