"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
require("./db");
const groups_1 = __importDefault(require("./Routes/groups"));
const meetings_1 = __importDefault(require("./Routes/meetings"));
const app = (0, express_1.default)();
app.use(body_parser_1.default.json());
const port = 3000;
app.use('/groups', groups_1.default);
app.use('/meetings', meetings_1.default);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map