const fs = require("fs");
const path = require("path");
const jre = require("./jre");

function getClassPath() {
  const target = path.normalize(path.join(__dirname, "..", "target"));
  const lib = path.normalize(path.join(__dirname, "..", "npm", "lib"));
  const swaggerCodegenJar = new RegExp(`\\${path.sep}swagger-codegen-.*jar$`);
  return fs
    .readdirSync(target)
    .map((file) => path.join(target, file))
    .filter((path) => path.match(swaggerCodegenJar))
    .concat(fs.readdirSync(lib).map((file) => path.join(lib, file)));
}

function executeCodegen() {
  const args = process.argv.slice(2);
  jre.execute(getClassPath(), "io.swagger.codegen.v3.cli.SwaggerCodegen", args);
}

module.exports = {
  executeCodegen,
};
